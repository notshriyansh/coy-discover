import { copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

if (process.env.VERCEL) {
  const bundledDatabasePath = join(process.cwd(), "prisma", "vercel.db");

  const runtimeDatabasePath = "/tmp/coy-discover.db";

  if (!existsSync(runtimeDatabasePath)) {
    if (!existsSync(bundledDatabasePath)) {
      throw new Error(
        `Packaged SQLite database not found: ${bundledDatabasePath}`,
      );
    }

    copyFileSync(bundledDatabasePath, runtimeDatabasePath);
  }

  process.env.DATABASE_URL = `file:${runtimeDatabasePath}`;
}
