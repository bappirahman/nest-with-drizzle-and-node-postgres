import { Module } from '@nestjs/common';
import { DbModule } from './module/db/db.module';
import { ConfigModule } from '@nestjs/config';
import { UsersController } from './module/users/users.controller';
import { UsersModule } from './module/users/users.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), DbModule, UsersModule],
  controllers: [UsersController],
  providers: [],
})
export class AppModule {}
