/* eslint-disable prettier/prettier */
import { Controller, Get, Param, ParseIntPipe, UseFilters } from '@nestjs/common';
import { HttpExceptionFilter } from 'src/filters/exception/exception.filter';

@Controller('exception')
export class ExceptionController {

    @Get('hello/:id')
    @UseFilters(HttpExceptionFilter)
    gethello(@Param('id',ParseIntPipe) id:number){
        return{
            message:`Your ID is ${id}`
        }
    }
}
