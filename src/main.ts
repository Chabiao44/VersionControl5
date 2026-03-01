import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import helmet from 'helmet';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  app.use(helmet());
  // เปิดใช้ ValidationPipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // ตัด field แปลกปลอมทิ้งอัตโนมัติ
      forbidNonWhitelisted: true, // (Optional) แจ้ง Error ถ้ามี field แปลกปลอม
      transform: true, // แปลง payload เป็น class ตาม DTO
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
