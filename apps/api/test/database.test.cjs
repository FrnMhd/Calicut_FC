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
