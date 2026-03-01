// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';

// @Module({
//   imports: [],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}
// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

import { ProductsModule } from './products/products.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    // โหลดไฟล์ .env แบบ global
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // ตั้งค่า Rate Limit
    ThrottlerModule.forRoot([
      {
        ttl: 60_000, // 1 นาที
        limit: 100, // 100 request ต่อ 1 นาที
      },
    ]),

    // เชื่อม MongoDB
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI'),
      }),
    }),

    // เปิดให้เข้าถึงโฟลเดอร์ uploads ผ่าน browser
    ServeStaticModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const uploadDest = config.get<string>('UPLOAD_DEST') || 'uploads';
        const normalized = uploadDest.replace(/^\.\/+/, '');

        return [
          {
            rootPath: join(process.cwd(), normalized),
            serveRoot: '/uploads',
          },
        ];
      },
    }),

    ProductsModule,
    UsersModule,
    AuthModule,
  ],

  // ตั้ง Global Throttler Guard
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
