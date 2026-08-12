// tester가 추가한 검증용 테스트입니다.
// coder가 만든 기존 app.controller.spec.ts는 `new AppService()`처럼
// NestJS의 의존성 주입(DI) 컨테이너를 거치지 않고 클래스를 직접 만들어 확인했습니다.
// 이 파일은 실제 배포에 가까운 방식으로, NestJS의 `Test.createTestingModule`로
// 진짜 애플리케이션을 띄우고 HTTP 요청까지 흘려보내 확인합니다.
import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from './app.module';
import { AppController } from './app.controller';

describe('AppModule (NestJS 테스트 모듈로 실제 앱 확인)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('DI 컨테이너에서 꺼낸 AppController.getHealth()가 {status: "ok"}를 돌려줍니다', () => {
    const controller = app.get(AppController);
    expect(controller.getHealth()).toEqual({ status: 'ok' });
  });

  it('GET /health 는 실제 HTTP 응답으로 {"status":"ok"}를 200으로 돌려줍니다', async () => {
    const response = await request(app.getHttpServer()).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('GET / 는 "Hello World!" 문자열을 200으로 돌려줍니다', async () => {
    const response = await request(app.getHttpServer()).get('/');

    expect(response.status).toBe(200);
    expect(response.text).toBe('Hello World!');
  });

  // 경계·오류 케이스: 정의되지 않은 주소는 404를 돌려줘야 합니다.
  it('GET /없는-경로 처럼 정의되지 않은 주소는 404를 돌려줍니다', async () => {
    const response = await request(app.getHttpServer()).get('/없는-경로');

    expect(response.status).toBe(404);
  });

  // 경계 케이스: health 응답에 status 외 다른 키가 실수로 섞여 들어가지 않는지 확인합니다.
  it('GET /health 응답에는 status 키 하나만 있고, 다른 값이 섞여 있지 않습니다', async () => {
    const response = await request(app.getHttpServer()).get('/health');

    expect(Object.keys(response.body)).toEqual(['status']);
  });
});
