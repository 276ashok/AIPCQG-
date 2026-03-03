import express from 'express';
import { createServer as createViteServer } from 'vite';
import tls from 'tls';
import { URL } from 'url';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/security/ssl-check', async (req, res) => {
    const { domain } = req.body;
    if (!domain) {
      return res.status(400).json({ error: 'Domain is required' });
    }

    try {
      const hostname = new URL(domain.startsWith('http') ? domain : `https://${domain}`).hostname;
      
      const socket = tls.connect(443, hostname, { servername: hostname }, () => {
        const cert = socket.getPeerCertificate();
        if (!cert || Object.keys(cert).length === 0) {
          socket.destroy();
          return res.status(404).json({ error: 'No certificate found' });
        }

        const validTo = new Date(cert.valid_to);
        const now = new Date();
        const daysRemaining = Math.ceil((validTo.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

        res.json({
          domain: hostname,
          issuer: cert.issuer.O || cert.issuer.CN,
          validTo: cert.valid_to,
          daysRemaining,
          status: daysRemaining > 0 ? 'Valid' : 'Expired',
        });
        socket.destroy();
      });

      socket.on('error', (err) => {
        res.status(500).json({ error: err.message });
        socket.destroy();
      });

      socket.setTimeout(5000, () => {
        res.status(500).json({ error: 'Timeout' });
        socket.destroy();
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production static serving would go here
    app.use(express.static('dist'));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
