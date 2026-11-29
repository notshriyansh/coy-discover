import { defineConfig } from "vitest/config";

// Keep automated tests isolated from the development database.
process.env.DATABASE_URL = "file:./test.db";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    testTimeout: 10000,
  },
});
