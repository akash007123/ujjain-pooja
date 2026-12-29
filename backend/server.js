import { env } from './src/config/env.js';
import { connectDatabase, disconnectDatabase } from './src/config/db.js';
import { createApp } from './src/app.js';
import { startSeoJobWorker, stopSeoJobWorker } from './src/services/seoJobQueueService.js';

async function startServer() {
  try {
    await connectDatabase();
    const app = createApp();
    startSeoJobWorker();

    const server = app.listen(env.port, () => {
      console.log(`[SERVER] Poojan API running on http://localhost:${env.port} (${env.nodeEnv})`);
      console.log(`[SERVER] Allowed CORS origins: ${env.allowedOrigins.join(', ')}`);
    });

    const shutdown = async (signal) => {
      console.log(`\n[SERVER] Received ${signal}. Shutting down gracefully...`);
      stopSeoJobWorker();
      server.close(async () => {
        await disconnectDatabase();
        process.exit(0);
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (err) {
    console.error('[SERVER] Failed to start:', err.message);
    process.exit(1);
  }
}

startServer();
