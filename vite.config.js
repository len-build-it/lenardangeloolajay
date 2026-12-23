import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        aqone: resolve(root, 'aqone/index.html'),
        devguild: resolve(root, 'devguild/index.html'),
        credentials: resolve(root, 'credentials/index.html'),
        blog: resolve(root, 'blog/index.html'),
        blogBarThatKeepsMoving: resolve(root, 'blog/the-bar-that-keeps-moving/index.html'),
        blogMyFirstHackathon: resolve(root, 'blog/my-first-hackathon/index.html'),
        blogCodeIsntEnough: resolve(root, 'blog/when-i-learned-code-isnt-enough/index.html'),
      },
    },
  },
});
