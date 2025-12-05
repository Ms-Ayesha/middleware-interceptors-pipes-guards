/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
import { IsEmail, IsNotEmpty, IsString, IsInt } from 'class-validator';

export class createuserdto {

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail({}, { message: "invalid email format" })
    @IsNotEmpty()
    email: string;

    @IsInt()
    age: number;
}
