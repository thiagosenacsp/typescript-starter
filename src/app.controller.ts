import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller('/')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('hello')
  // Decorator NestJS para métodos HTTP
  getHello(): string {
    return this.appService.getHello();
  }
}
