
export type DrizzleDB = Awaited<ReturnType<typeof import('drizzle-orm/node-postgres').drizzle>>;
