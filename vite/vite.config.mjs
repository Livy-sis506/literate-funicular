import react from '@vitejs/plugin-react';

// Plugin to ensure WebP files are served with correct MIME type
// This is needed for Debian/Linux systems where MIME types may not be properly detected
const webpMimeTypePlugin = () => {
  return {
    name: 'webp-mime-type',
    configureServer(server) {
      // Intercept responses to fix MIME types for WebP files
      // Note: We DON'T intercept ?import requests - Vite needs to handle those as JS modules
      server.middlewares.use((req, res, next) => {
        // Only fix MIME types for direct image requests (without ?import)
        // The ?import parameter is used by Vite to return a JS module with the URL
        if (req.url && req.url.includes('.webp') && !req.url.includes('?import')) {
          // Intercept response to fix MIME type
          const originalSetHeader = res.setHeader.bind(res);
          const originalWriteHead = res.writeHead.bind(res);
          
          // Override setHeader to always use image/webp for WebP files
          res.setHeader = function(name, value) {
            if (name.toLowerCase() === 'content-type') {
              return originalSetHeader('Content-Type', 'image/webp');
            }
            return originalSetHeader(name, value);
          };
          
          // Override writeHead to ensure correct MIME type
          res.writeHead = function(statusCode, statusMessage, headers) {
            if (typeof statusMessage === 'object') {
              headers = statusMessage;
              statusMessage = undefined;
            }
            if (headers) {
              const normalizedHeaders = {};
              for (const [key, val] of Object.entries(headers)) {
                normalizedHeaders[key.toLowerCase()] = val;
              }
              // Force image/webp for WebP files
              normalizedHeaders['content-type'] = 'image/webp';
              if (statusMessage) {
                return originalWriteHead(statusCode, statusMessage, normalizedHeaders);
              }
              return originalWriteHead(statusCode, normalizedHeaders);
            }
            if (statusMessage) {
              return originalWriteHead(statusCode, statusMessage);
            }
            return originalWriteHead(statusCode);
          };
          
          // Set headers early as fallback
          res.setHeader('Content-Type', 'image/webp');
          res.setHeader('Cache-Control', 'public, max-age=31536000');
        }
        next();
      });
    }
  };
};

export default {
  plugins: [
    react({
      include: '**/*.{jsx,js}',
      jsxRuntime: 'automatic',
    }),
    webpMimeTypePlugin()
  ],
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
  build: {
    manifest: true,
    production: true,
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: './main.js'
      }
    }
  },
  server: {
    host: '0.0.0.0',
    port: process.env.VITE_PORT,
    strictPort: true,
    fs: {
      // Allow serving files from the project root
      strict: false,
    },
    proxy: {
      '/api': {
        target: `http://localhost:${process.env.FLASK_PORT}`,
        changeOrigin: true,
        secure: false,
      }
    }
  },

  resolve: {
    alias: {
      '@': '/src',
    }
  }
};

