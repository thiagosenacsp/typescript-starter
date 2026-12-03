import { Injectable } from '@nestjs/common';

@Injectable()
// Decorator do NestJS
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
