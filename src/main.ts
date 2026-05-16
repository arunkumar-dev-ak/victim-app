import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CatchEverythingFilter } from './common/filters/catch_everything_filter';
import { TrimAndValidatePipe } from './common/pipe/validation_pipe';
import { SqsService } from './sqs/sqs.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalFilters(new CatchEverythingFilter(new SqsService()));

  /*----- Global pipes -----*/
  app.useGlobalPipes(new TrimAndValidatePipe());

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

/*-----

Steps to push the docker image to the ECR

1.Login to ecr using
aws ecr get-login-password --region ap-south-1 \
| docker login \
--username AWS \
--password-stdin <your-account-id>.dkr.ecr.ap-south-1.amazonaws.com

2.Build Docker Image
docker build -t resume-app .

3.Tag the Image
docker tag resume-app:latest <account-id>.dkr.ecr.ap-south-1.amazonaws.com/resume-app:latest

4.Push To ECR
docker push <account-id>.dkr.ecr.ap-south-1.amazonaws.com/resume-app:latest

----*/
