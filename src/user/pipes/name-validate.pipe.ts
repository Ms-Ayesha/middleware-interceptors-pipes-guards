/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable prettier/prettier */
import { Injectable, PipeTransform, BadRequestException } from "@nestjs/common";

@Injectable()
export class NameValidatePipe implements PipeTransform {
  transform(value: any) {

    if (value.name.includes(" ")) {
      throw new BadRequestException("Name should not contain spaces");
    }

    return value;
  }
}
