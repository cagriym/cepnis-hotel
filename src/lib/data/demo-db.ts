import { createSeedDatabase } from "@/lib/data/seed";
import type { DemoDatabase } from "@/lib/types/domain";

declare global {
  var __cepnisDemoDb: DemoDatabase | undefined;
}

export function getDemoDb(): DemoDatabase {
  if (!globalThis.__cepnisDemoDb) {
    globalThis.__cepnisDemoDb = createSeedDatabase();
  }

  return globalThis.__cepnisDemoDb;
}

export function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
