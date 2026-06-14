import 'dotenv/config';

export const APP_CONFIG = {
  port: Number(process.env.PORT ?? 3000),
};

export const DB_CONFIG = {
  url: process.env.DATABASE_URL,
};

export const ELASTIC_CONFIG = {
  node: process.env.ELASTIC_NODE,
  username: process.env.ELASTIC_USERNAME,
  password: process.env.ELASTIC_PASSWORD,
};
