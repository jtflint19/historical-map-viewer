import { defineConfig } from 'vitest/config'

// Vitest uses its own esbuild-based transform (which honours the `react-jsx`
// setting in tsconfig), so the Vite React plugin is intentionally omitted here
// to avoid a Vite 8 (rolldown) vs Vitest plugin-type mismatch.
export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    css: true,
  },
})
