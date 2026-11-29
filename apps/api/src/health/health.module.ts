import { Controller, Get, Module } from '@nestjs/common';
@Controller({path:'health',version:'1'})
export class HealthController {
 @Get('live') live(){return {status:'ok'};}
 @Get('ready') ready(){return {status:'ok',checks:{application:'ok'}};}
}
@Module({controllers:[HealthController]})
export class HealthModule {}
