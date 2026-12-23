import { inlineSchemaTests } from '@systemfsoftware/effect-schema-vite'
import { defineConfig, sharedConfig } from '@systemfsoftware/vitest-config'

export default defineConfig({
  ...sharedConfig,
  plugins: [inlineSchemaTests({ shards: 2 })],
  test: {
    ...sharedConfig.test,
    include: ['src/**/*.test.ts'],
    setupFiles: [sharedConfig.test?.setupFiles ?? [], './vitest-setup.ts'].flat(),
  },
})
