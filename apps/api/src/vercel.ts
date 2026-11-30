import { copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import type { Request, Response } from "express";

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

const appPromise = import("./app.js").then(({ app }) => app);

export default async function handler(req: Request, res: Response) {
  const app = await appPromise;
  return app(req, res);
}
