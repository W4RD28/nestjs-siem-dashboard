import 'dotenv/config';

function required(name: string) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} is required`);
  }

  return value;
}

required('DATABASE_URL')

required('ELASTIC_NODE');
