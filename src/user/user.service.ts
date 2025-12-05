/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {

    private user: any[] = [];

    create(user: any) {
        this.user.push(user);
        return {
            message: "user created successfully",
            user,
        };
    }

    findAll() {
        return this.user;
    }
}
