import { createApp } from './bootstrap';
import { environment } from './config/environment';
async function main(){
 const config=environment();
 const app=await createApp();
 await app.listen(config.port,config.host);
}
main().catch(()=>{console.error('API startup failed');process.exitCode=1;});
