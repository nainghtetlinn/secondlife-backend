import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ValidationFailedException } from './common/exceptions/validation-failed.exception';
import { ApiExceptionFilter } from './common/filters';
import { ApiResponseInterceptor } from './common/interceptors';
import { RootModule } from './root.module';

async function bootstrap() {
  const app = await NestFactory.create(RootModule);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      exceptionFactory: (errors) => {
        return new ValidationFailedException(errors);
      },
    }),
  );
  app.useGlobalFilters(new ApiExceptionFilter());
  app.useGlobalInterceptors(new ApiResponseInterceptor());
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
