import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: true,
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      // 'Access-Control-Allow-Methods',
      // 'Access-Control-Request-Headers',
      // 'Access-Control-Allow-Origin',
    ],
  });
  // Test database connection
  console.log('🚀 Starting application...');
  console.log(
    '📊 Database URL:',
    process.env.DATABASE_URL ? '✅ Set' : '❌ Not set',
  );

  await app.listen(4000);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
