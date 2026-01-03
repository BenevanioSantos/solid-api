
import { app } from './app.js';
import { envSchema } from './env/index.js';

app.listen({
  host: '0.0.0.0',
  port: envSchema.PORT,
}).then(() => {
  console.log(`HTTP server running on http://localhost:${envSchema.PORT}`);
});