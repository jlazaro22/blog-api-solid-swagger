import closeWithGrace from 'close-with-grace';

import { app } from './app';
import { env } from './env';
import { prisma } from './lib/prisma';

(async () => {
  try {
    await app
      .listen({
        host: env.HOST,
        port: env.PORT,
      })
      .then(() => {
        app.log.info(`HTTP Server up on http://localhost:${env.PORT}`);
      })
      .catch((err) => {
        app.log.error(err);
        process.exit(1);
      });

    closeWithGrace(
      { delay: env.CLOSE_WITH_GRACE_DELAY ?? 500 },
      async ({ signal, err }) => {
        if (err) {
          app.log.error({ err }, 'Error during server shutdown.');
        } else {
          await prisma.$disconnect();
          app.log.info(`${signal} signal received, server SHUTDOWN.`);
        }

        await app.close();
      },
    );
  } catch (error) {
    app.log.error(error, 'Failed to start the server.');
    await prisma.$disconnect();

    if (env.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
})();
