import react from '@vitejs/plugin-react';

export default {
  plugins: [
    react({
      include: '**/*.{jsx,js}',
      jsxRuntime: 'automatic',
    })
  ],
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: process.env.VITE_PORT,
    strictPort: true,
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

