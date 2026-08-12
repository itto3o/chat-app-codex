import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // 서버가 살아있는지 확인하는 아주 단순한 응답입니다.
  @Get('health')
  getHealth(): { status: string } {
    return this.appService.getHealth();
  }
}
