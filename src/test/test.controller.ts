/* eslint-disable prettier/prettier */
/* eslint-disable prettier/prettier */
import { Controller, Get, UseInterceptors } from "@nestjs/common";
import { ErrorsInterceptor } from "src/interceptors/errors/errors.interceptor";
import { LoggingInterceptor } from "src/interceptors/logging/logging.interceptor";
import { TimeoutInterceptor } from "src/interceptors/timeout/timeout.interceptor";
import { TransformInterceptor } from "src/interceptors/transform/transform.interceptor";

@Controller('test')
export class TestController {

    @Get()
    @UseInterceptors(LoggingInterceptor, TransformInterceptor)
    getHello() {
        return { message: "This is test data" };
    }

    @Get('slow')
    @UseInterceptors(TimeoutInterceptor)
    slowApi() {
        return new Promise((resolve) => {
            setTimeout(() => resolve("slow response"), 5000);
        });
    }

    @Get('error')
    @UseInterceptors(ErrorsInterceptor)
    errorApi() {
        throw new Error("Something went wrong");
    }

}