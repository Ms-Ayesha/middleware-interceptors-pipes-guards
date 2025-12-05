/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { PipeTransform, Injectable } from '@nestjs/common';

@Injectable()
export class EmailValidatePipe implements PipeTransform {
    transform(value: any) {
        if (value.email) {
            value.email = value.email.toLowerCase();
        }
        return value;
    }
}
