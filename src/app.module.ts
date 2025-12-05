/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { UserRolesController } from './user-roles/user-roles.controller';
import { ExceptionController } from './exception/exception.controller';
import { TestController } from './test/test.controller';

@Module({
  imports: [UserModule],
  controllers: [AppController, UserRolesController, ExceptionController, TestController],
  providers: [AppService],
})
export class AppModule { }
