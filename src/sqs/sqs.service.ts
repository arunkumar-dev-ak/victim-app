import { Injectable, Logger } from '@nestjs/common';
import { SQSClient, SendMessageCommand } from '@aws-sdk/client-sqs';

@Injectable()
export class SqsService {
  private sqsClient: SQSClient;
  private readonly logger = new Logger(SqsService.name);

  constructor() {
    this.sqsClient = new SQSClient({
      region: process.env.AWS_REGION!,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    });
  }

  async pushToQueue(queueUrl: string, payload: any) {
    try {
      const command = new SendMessageCommand({
        QueueUrl: queueUrl,
        MessageBody: JSON.stringify({
          ...payload,
          timestamp: new Date().toISOString(),
        }),
      });

      const response = await this.sqsClient.send(command);

      this.logger.log(
        `Successfully pushed log to SQS. MessageId: ${response.MessageId} | Queue: ${queueUrl.split('/').pop()}`,
      );
    } catch (error) {
      // We don't want the logger itself to crash the app, but we should know if AWS is down
      //   console.error('Failed to push to SQS:', error);
      this.logger.error(
        'Failed to push to SQS',
        error instanceof Error ? error.stack : '',
      );
    }
  }
}
