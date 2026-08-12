// 이 파일은 서버(api) 골격에서 Vitest가 실제로 도는지 확인하기 위한
// 아주 간단한 예시 테스트입니다. NestJS의 의존성 주입 컨테이너를 거치지 않고
// 클래스를 직접 만들어(new) 확인합니다.
import { describe, expect, it } from 'vitest';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  it('GET /health 는 서버가 살아있음을 알려줍니다', () => {
    const appService = new AppService();
    const appController = new AppController(appService);

    expect(appController.getHealth()).toEqual({ status: 'ok' });
  });
});
