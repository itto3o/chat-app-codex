import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // 서버 포트는 3001로 확정되어 있습니다 (구글 콘솔에 등록된 리디렉션 주소가 이 포트를 가리킴).
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
