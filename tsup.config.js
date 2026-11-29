import { defineConfig } from 'tsup'

export default defineConfig({
    entry: ['src/index.js'],
    format: ['cjs', 'esm'], // outputs both .cjs and .mjs
    outDir: 'dist',
    external: ['react', 'framer-motion'], // don't bundle peer deps
    loader: {
        '.css': 'copy', // copy CSS files as-is
    },
})