const {test}=require('node:test');
const assert=require('node:assert/strict');
const {environment}=require('../dist/config/environment');
const {createApp}=require('../dist/bootstrap');
test('environment defaults and rejects invalid values',()=>{
 assert.equal(environment({}).port,3001);
 for(const PORT of ['0','65536','abc','1.5','']) assert.throws(()=>environment({PORT}));
 assert.throws(()=>environment({NODE_ENV:'invalid'}));
 assert.throws(()=>environment({HOST:'bad host'}));
});
test('versioned health and sanitized errors',async()=>{
 const app=await createApp();
 try{
 await app.listen(0,'127.0.0.1');
 const url=await app.getUrl();
 for(const path of ['live','ready']){
 const res=await fetch(url+'/api/v1/health/'+path);
 assert.equal(res.status,200);
 assert.equal((await res.json()).status,'ok');
 }
 const res=await fetch(url+'/api/v1/missing');
 assert.equal(res.status,404);
 assert.deepEqual(await res.json(),{statusCode:404,message:'Not found'});
 }finally{await app.close();}
});
