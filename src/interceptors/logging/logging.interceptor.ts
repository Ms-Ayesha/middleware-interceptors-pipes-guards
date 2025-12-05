/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { finalize, Observable } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {

    const request = context.switchToHttp().getRequest();
    const { method, url } = request;

    const start = Date.now();
    console.log(`${method} ${url} - Request Recieved`);

    return next.handle().pipe(
      finalize(() => {
        const end = Date.now();
        console.log(`${method} ${url} - Completed in ${end - start}ms`);

      }),
    );
  }
}