import { createApp } from './app';
import { loadConfig } from './config/env';

const bootstrap = async () => {
    try {
        const config = loadConfig();
        const app = await createApp();

        app.listen(config.serverPort, () => {
            console.log(`Server running on http://localhost:${config.serverPort}`);
        });
    } catch (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
};

bootstrap().catch(err => {
    console.error('Unhandled error during bootstrap:', err);
    process.exit(1);
});