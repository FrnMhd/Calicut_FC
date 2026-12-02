const {test}=require('node:test');
const assert=require('node:assert/strict');
const {PrismaClient}=require('../dist/generated/prisma/client.js');
test('seed, uniqueness and transaction rollback',async()=>{
 const db=new PrismaClient({adapter:new (require('@prisma/adapter-pg').PrismaPg)({connectionString:process.env.DATABASE_URL,connectionTimeoutMillis:3000})});
 try{
 const p=await db.player.findUniqueOrThrow({where:{slug:'qa-example-player'}});
 assert.equal(p.status,'DRAFT');
 await assert.rejects(db.player.create({data:{slug:p.slug,name:'Duplicate',number:0,position:'GK',country:'IND'}}),{code:'P2002'});
 await assert.rejects(db.$transaction(async tx=>{await tx.player.update({where:{id:p.id},data:{name:'Rollback'}});throw new Error('rollback');}),/rollback/);
 assert.equal((await db.player.findUniqueOrThrow({where:{id:p.id}})).name,p.name);
 }finally{await db.$disconnect();}
});

test('admin session requires an active account, a current session and same-origin logout', async () => {
 const {createHash, randomBytes} = require('node:crypto');
 const {createApp} = require('../dist/bootstrap');
 const previous = process.env.ADMIN_ORIGIN;
 process.env.ADMIN_ORIGIN = 'http://localhost:5174';
 const db = new PrismaClient({adapter:new (require('@prisma/adapter-pg').PrismaPg)({connectionString:process.env.DATABASE_URL})});
 const token = randomBytes(32).toString('base64url');
 const digest = createHash('sha256').update(token).digest('hex');
 const admin = await db.admin.create({data:{email:token+'@example.invalid'}});
 const app = await createApp();
 try {
   await app.listen(0,'127.0.0.1');
   const url = (await app.getUrl())+'/api/v1/admin/auth/';
   const headers = {cookie:'cfc-session='+token};
   const status = async () => (await fetch(url+'session',{headers})).status;
   assert.equal(await status(),401);
   await db.adminSession.create({data:{digest,adminId:admin.id,expires:new Date(Date.now()-1000)}});
   assert.equal(await status(),401);
   await db.adminSession.update({where:{digest},data:{expires:new Date(Date.now()+60000)}});
   assert.equal(await status(),200);
   await db.admin.update({where:{id:admin.id},data:{disabled:true}});
   assert.equal(await status(),401);
   await db.admin.update({where:{id:admin.id},data:{disabled:false}});
   assert.equal((await fetch(url+'logout',{method:'POST',headers})).status,401);
   assert.equal((await fetch(url+'logout',{method:'POST',headers:{...headers,origin:process.env.ADMIN_ORIGIN}})).status,201);
   assert.equal(await status(),401);
 } finally {
   await app.close();
   await db.admin.delete({where:{id:admin.id}});
   await db.$disconnect();
   if(previous===undefined) delete process.env.ADMIN_ORIGIN;
   else process.env.ADMIN_ORIGIN=previous;
 }
});


test('password invitation, login, rate limit and logout',async()=>{
 const {createHash,randomBytes}=require('node:crypto');const {createApp}=require('../dist/bootstrap');const previous=process.env.ADMIN_ORIGIN;process.env.ADMIN_ORIGIN='http://localhost:5174';
 const db=new PrismaClient({adapter:new (require('@prisma/adapter-pg').PrismaPg)({connectionString:process.env.DATABASE_URL})});const invite=randomBytes(32).toString('base64url'),email='qa-'+randomBytes(16).toString('hex')+'@example.invalid',password='unique test passphrase 2026';
 const admin=await db.admin.create({data:{email,inviteHash:createHash('sha256').update(invite).digest('hex'),inviteExpires:new Date(Date.now()+60000)}});
 const app=await createApp();try{await app.listen(0,'127.0.0.1');const url=(await app.getUrl())+'/api/v1/admin/auth/';const post=(path,body,extra={})=>fetch(url+path,{method:'POST',headers:{origin:process.env.ADMIN_ORIGIN,'Content-Type':'application/json',...extra},body:JSON.stringify(body)});
 assert.equal((await post('password/enroll',{email,password,invite},{origin:'https://wrong.example'})).status,401);
 assert.equal((await post('password/enroll',{email,password:'short',invite})).status,400);
 const enrolled=await post('password/enroll',{email:email.toUpperCase(),password,invite});assert.equal(enrolled.status,201);const first=enrolled.headers.get('set-cookie').split(';')[0];assert.match(enrolled.headers.get('set-cookie'),/HttpOnly; SameSite=Strict/);
 const stored=await db.admin.findUniqueOrThrow({where:{id:admin.id}});assert.match(stored.passwordHash,/^scrypt:v1:/);assert.equal(stored.inviteHash,null);
 assert.equal((await post('password/enroll',{email,password,invite})).status,401);
 assert.equal((await post('password/login',{email,password:'wrong'})).status,401);
 const login=await post('password/login',{email:email.toUpperCase(),password},{cookie:first});assert.equal(login.status,201);const session=login.headers.get('set-cookie').split(';')[0];assert.notEqual(first,session);
 assert.equal((await fetch(url+'session',{headers:{cookie:first}})).status,401);
 assert.equal((await fetch(url+'session',{headers:{cookie:session}})).status,200);
 await post('logout',{}, {cookie:session});assert.equal((await fetch(url+'session',{headers:{cookie:session}})).status,401);
 for(let i=0;i<5;i++)assert.equal((await post('password/login',{email,password:'incorrect'})).status,401);
 assert.equal((await post('password/login',{email,password})).status,429);
 }finally{await app.close();await db.admin.delete({where:{id:admin.id}});await db.adminPasswordAttempt.deleteMany({where:{key:{in:['login:','enroll:'].map(p=>createHash('sha256').update(p+email).digest('hex'))}}});await db.$disconnect();if(previous===undefined)delete process.env.ADMIN_ORIGIN;else process.env.ADMIN_ORIGIN=previous}
});


test('password change and operator recovery revoke all sessions and reject replay',async()=>{
 const {randomBytes,createHash}=require('node:crypto'),{execFileSync}=require('node:child_process'),{createApp}=require('../dist/bootstrap'),{hashPassword}=require('../dist/auth/password');
 const previous=process.env.ADMIN_ORIGIN;process.env.ADMIN_ORIGIN='http://localhost:5174';
 const db=new PrismaClient({adapter:new (require('@prisma/adapter-pg').PrismaPg)({connectionString:process.env.DATABASE_URL})});
 const email='recovery-'+randomBytes(12).toString('hex')+'@example.invalid',old=randomBytes(24).toString('base64url'),next=randomBytes(24).toString('base64url'),last=randomBytes(24).toString('base64url');
 const admin=await db.admin.create({data:{email,passwordHash:await hashPassword(old)}});
 const app=await createApp();try{await app.listen(0,'127.0.0.1');const url=(await app.getUrl())+'/api/v1/admin/auth/';
 const post=(path,body,cookie,origin=process.env.ADMIN_ORIGIN)=>fetch(url+path,{method:'POST',headers:{origin,'Content-Type':'application/json',...(cookie?{cookie}:{})},body:JSON.stringify(body)});
 const login=async password=>{const res=await post('password/login',{email,password});assert.equal(res.status,201);return res.headers.get('set-cookie').split(';')[0]};
 const status=async cookie=>(await fetch(url+'session',{headers:{cookie}})).status;
 const first=await login(old),second=await login(old);
 assert.equal((await post('password/change',{currentPassword:old,newPassword:next})).status,401);
 assert.equal((await post('password/change',{currentPassword:old,newPassword:next},first,'https://wrong.example')).status,401);
 assert.equal((await post('password/change',{currentPassword:'wrong',newPassword:next},first)).status,401);
 assert.equal((await post('password/change',{currentPassword:old,newPassword:next},first)).status,201);
 assert.equal(await status(first),401);assert.equal(await status(second),401);
 assert.equal((await post('password/login',{email,password:old})).status,401);
 const third=await login(next);
 const issue=()=>execFileSync(process.execPath,['prisma/recover-admin.cjs',email,'--identity-verified'],{encoding:'utf8'}).trim();
 const expired=issue();await db.admin.update({where:{id:admin.id},data:{resetExpires:new Date(0)}});
 assert.equal((await post('password/reset',{email,password:last,code:expired})).status,401);
 const replaced=issue(),code=issue();
 assert.equal((await post('password/reset',{email,password:last,code:replaced})).status,401);
 assert.equal((await post('password/reset',{email,password:last,code})).status,201);
 assert.equal(await status(third),401);
 assert.equal((await post('password/reset',{email,password:last,code})).status,401);
 assert.equal((await post('password/login',{email,password:next})).status,401);
 assert.equal(await status(await login(last)),200);
 const stored=await db.admin.findUniqueOrThrow({where:{id:admin.id}});assert.equal(stored.resetHash,null);assert.equal(stored.authVersion,2);
 }finally{await app.close();await db.admin.delete({where:{id:admin.id}});await db.adminPasswordAttempt.deleteMany({where:{key:{in:['login:','change:','reset:'].map(p=>createHash('sha256').update(p+email).digest('hex'))}}});await db.$disconnect();if(previous===undefined)delete process.env.ADMIN_ORIGIN;else process.env.ADMIN_ORIGIN=previous}
});
