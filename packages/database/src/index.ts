import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema.js";

export function createDatabase(databaseUrl: string) {
  let db: ReturnType<typeof drizzle<typeof schema>>;
  let client: ReturnType<typeof postgres>;
  try {
    if (!databaseUrl) throw new Error("DATABASE_URL not configured");
    client = postgres(databaseUrl, {
      max: Number(process.env.DB_POOL_SIZE ?? 20),
      idle_timeout: 20,
      connect_timeout: 10,
      prepare: false,
    });
    db = drizzle(client, { schema });
  } catch {
    console.warn("[AI Studio] Database not connected — using mock");
    const noOp = {
      findMany: async () => [],
      findFirst: async () => null,
      findUnique: async () => null,
      create: async (d: { data?: unknown }) => d?.data ?? {},
      update: async (d: { data?: unknown }) => d?.data ?? {},
      delete: async () => ({}),
    };
    const chainMock: unknown = new Proxy(() => chainMock, {
      get: (_, prop) => {
        if (prop === "then") return undefined;
        if (prop === "execute" || prop === "returning") return async () => [];
        return chainMock;
      },
    });
    db = new Proxy(
      {},
      {
        get: (_, prop) => {
          if (prop === "query") return new Proxy({}, { get: () => noOp });
          if (prop === "transaction")
            return async (fn: (tx: unknown) => Promise<unknown>) => fn(db);
          if (prop === "execute") return async () => [];
          return () => chainMock;
        },
      },
    ) as unknown as ReturnType<typeof drizzle<typeof schema>>;
    client = {
      end: async () => {},
    } as unknown as ReturnType<typeof postgres>;
  }
  return { db, client };
}

export * from "./schema.js";
