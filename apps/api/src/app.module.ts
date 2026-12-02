import { AdminAuthModule } from "./auth/admin-auth";
import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';
@Module({imports:[HealthModule,AdminAuthModule]})
export class AppModule {}
