import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    adapter: adapter({
      pages: 'build',
      assets: 'build',
      fallback: 'index.html', // Use if building a Single Page App (SPA), otherwise remove if fully prerendered
      precompress: false,
      strict: true
    }),
    paths: {
      // This dynamically reads the repository name from the environment variable during build
      base: process.env.BASE_PATH ?? ''
    }
  }
};

export default config;
