import 'dotenv/config';
import { z } from 'zod';

const env =  z.object({
  NODE_ENV: z.enum(['DEV', 'PROD', 'TEST']).default('DEV'),
  PORT: z.coerce.number().default(3000),
});


export const envSchema = env.parse(process.env);
