import type { NextConfig } from 'next';

const config: NextConfig = {
  allowedDevOrigins: ['*.e2b.app'],
  async rewrites() {
    const api = process.env.API_ORIGIN || 'http://127.0.0.1:5000';
    const ai = process.env.AI_ORIGIN || 'http://127.0.0.1:8000';
    return ['api', 'uploads', 'socket.io', 'ai'].map(path => ({
      source: `/${path}/:rest*`,
      destination: `${path === 'ai' ? ai : api}/${path}/:rest*`,
    }));
  },
};

export default config;
