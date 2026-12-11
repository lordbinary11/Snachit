import 'dotenv/config';
import { Global, Injectable, Module } from '@nestjs/common';
import Joi from 'joi';

const schema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'test', 'production').default('development'),
  HOST: Joi.string().default('0.0.0.0'), PORT: Joi.number().port().default(3000),
  DATABASE_URL: Joi.string().required(), ACCESS_TOKEN_SECRET: Joi.string().min(32).required(),
  ACCESS_TOKEN_TTL: Joi.string().default('15m'), REFRESH_TOKEN_DAYS: Joi.number().integer().min(1).default(30),
  CORS_ORIGINS: Joi.string().default('http://localhost:8081'), LOG_LEVEL: Joi.string().default('info'),
}).unknown(true);
const { value, error } = schema.validate(process.env, { abortEarly: false, convert: true });
if (error) throw new Error(`Invalid server environment: ${error.message}`);

@Injectable()
export class ConfigService {
  get<T = string>(key: string, defaultValue?: T): T {
    const result = value[key] ?? defaultValue;
    return result as T;
  }
  getOrThrow<T = string>(key: string): T {
    const result = value[key];
    if (result === undefined) throw new Error(`Missing configuration: ${key}`);
    return result as T;
  }
}

@Global()
@Module({ providers: [ConfigService], exports: [ConfigService] })
export class EnvironmentModule {}
