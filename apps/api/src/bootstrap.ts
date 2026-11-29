import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ConsoleLogger, ValidationPipe, VersioningType } from '@nestjs/common';
import { AppModule } from './app.module';
import { ErrorFilter } from './common/errors';
export async function createApp(){
 const app=await NestFactory.create(AppModule,{logger:new ConsoleLogger({json:true})});
 app.setGlobalPrefix('api');
 app.enableVersioning({type:VersioningType.URI});
 app.useGlobalPipes(new ValidationPipe({whitelist:true,forbidNonWhitelisted:true,transform:true}));
 app.useGlobalFilters(new ErrorFilter());
 app.enableShutdownHooks();
 return app;
}
