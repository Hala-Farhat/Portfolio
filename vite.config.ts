import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function contactApiPlugin(): Plugin {
  return {
    name: 'contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        const env = loadEnv(server.config.mode, server.config.root, '');
        process.env.RESEND_API_KEY = process.env.RESEND_API_KEY || env.RESEND_API_KEY;

        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
        });
        req.on('end', () => {
          void (async () => {
            try {
              const { sendContactEmail, validateContactPayload } = await import(
                './api/lib/sendContactEmail'
              );
              const parsed = body ? JSON.parse(body) : {};
              const payload = validateContactPayload(parsed);

              if ('error' in payload) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: payload.error }));
                return;
              }

              await sendContactEmail(payload);
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true }));
            } catch (error) {
              const message = error instanceof Error ? error.message : 'Failed to send email';
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: message }));
            }
          })();
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), contactApiPlugin()],
  assetsInclude: ['**/*.txt'],
});
