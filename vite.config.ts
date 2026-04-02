import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: {
        index: 'src/index.ts',
        setup: 'src/setup.ts',
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        /^@shoelace-style\/shoelace/,
        /^@lit\/react/,
        /^lit/,
      ],
    },
    cssCodeSplit: true,
  },
});
