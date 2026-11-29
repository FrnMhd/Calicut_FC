const {PrismaClient}=require('@prisma/client');
const db=new PrismaClient();
async function seed(){
 if(process.env.NODE_ENV!=='test' && process.env.NODE_ENV!=='development') throw new Error('Development seed only');
 await db.player.upsert({where:{slug:'qa-example-player'},update:{},create:{slug:'qa-example-player',name:'QA Example Player',number:0,position:'GK',country:'IND'}});
}
seed().catch(e=>{console.error('Seed failed',e.code||'unknown');process.exitCode=1;}).finally(()=>db.$disconnect());
