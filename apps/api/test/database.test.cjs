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
