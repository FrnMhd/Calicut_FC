import { Injectable, Module, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
@Injectable()
export class DatabaseService extends PrismaClient implements OnModuleDestroy {
 async onModuleDestroy(){await this.$disconnect();}
 async ready(){await this.$queryRaw`SELECT 1`;}
}
@Module({providers:[DatabaseService],exports:[DatabaseService]})
export class DatabaseModule {}
