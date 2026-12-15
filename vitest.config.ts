import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/vitest/**/*.test.ts"],
    environment: "node",
    globals: true,
    // Real SQLite migrations/WAL writes contend on hosted Windows disks, especially under coverage.
    // Keep every persistence fixture and deadline while bounding concurrent test-file I/O.
    fileParallelism: process.platform !== "win32",
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov", "json-summary"],
      reportsDirectory: "coverage/vitest",
      include: [
        "apps/openassist-cli/src/lib/**/*.ts",
        "apps/openassistd/src/channel-settings.ts",
        "apps/openassistd/src/install-context.ts",
        "apps/openassistd/src/oauth-redirect.ts",
        "packages/config/src/operator-paths.ts",
        "packages/config/src/schema.ts",
        "packages/config/src/context-limits.ts",
        "packages/core-runtime/src/{attachments,clock-health,context,context-manager,memory,scheduler,one-shot,self-knowledge}.ts",
        "packages/storage-sqlite/src/context.ts",
        "packages/providers-shared/src/index.ts",
        "packages/storage-sqlite/src/one-shot.ts",
        "packages/providers-anthropic/src/index.ts",
        "packages/providers-codex/src/index.ts",
        "packages/providers-openai/src/index.ts",
        "packages/providers-openai-compatible/src/index.ts",
        "packages/tools-web/src/index.ts"
      ],
      exclude: [
        "**/*.d.ts",
        "**/dist/**",
        "**/node_modules/**",
        "tests/**"
      ],
      thresholds: {
        lines: 81,
        functions: 81,
        branches: 71,
        statements: 81
      }
    }
  }
});
