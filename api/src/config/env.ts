import * as dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

export const envSchema = z.object({
  REGION: z.string().nonempty(),
  DYNAMODB_TABLE: z.string().nonempty(),
  DYNAMODB_INDEX: z.string().nonempty(),
  SERVER_PORT: z.string().nonempty().transform(Number),
  DYNAMODB_ENDPOINT: z.string().optional(),
});

export type AppConfig = {
  region: string;
  dynamodbTable: string;
  dynamodbIndex: string;
  serverPort: number;
  dynamodbEndpoint?: string;
};

export function loadConfig(): AppConfig {
  const env = envSchema.parse(process.env);
  return {
    region: env.REGION,
    dynamodbTable: env.DYNAMODB_TABLE,
    dynamodbIndex: env.DYNAMODB_INDEX,
    serverPort: env.SERVER_PORT,
    dynamodbEndpoint: env.DYNAMODB_ENDPOINT || undefined,
  };
}

const env = envSchema.parse(process.env);

export const config = {
  region: env.REGION,
  dynamodbTable: env.DYNAMODB_TABLE,
  dynamodbIndex: env.DYNAMODB_INDEX,
  serverPort: env.SERVER_PORT,
  dynamodbEndpoint: env.DYNAMODB_ENDPOINT || undefined,
};

export function validateConfig() {
  if (!config.region || !config.dynamodbTable || !config.dynamodbIndex || !config.serverPort) {
    throw new Error('Missing required environment variables');
  }
}