/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable prettier/prettier */
import { Body, Controller, Get, Post, UseGuards, UsePipes } from '@nestjs/common';
import { UserService } from './user.service';
import { NameValidatePipe } from './pipes/name-validate.pipe';
import { EmailValidatePipe } from './pipes/email-validate.pipe';
import { createuserdto } from './dto/create-user.dto';
import { AuthGuard } from 'src/guards/auth/auth.guard';

@Controller('user')
export class UserController {

    constructor(private readonly userServise: UserService) { }

    @Get()
    @UseGuards(AuthGuard)
    getall() {
        return this.userServise.findAll();
    }

    @Post()
    @UsePipes(EmailValidatePipe, NameValidatePipe)
    createuser(@Body() data: createuserdto) {
        return this.userServise.create(data);
    }
}
