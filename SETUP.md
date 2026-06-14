# SETUP.md

## Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Docker & Docker Compose

---

## 1. Clone the repository

```bash
git clone <repository-url>
cd <project-directory>
```

---

## 2. Start the infrastructure services

The project provides PostgreSQL and Elasticsearch through Docker Compose.

Start them with:

```bash
docker-compose up -d
```

Verify the containers are running:

```bash
docker ps
```

---

## 3. Configure environment variables

Create a `.env` file from `.env.example`.

```bash
cp .env.example .env
```

Update the values as needed.

---

## 4. Install dependencies

```bash
npm install
```

---

## 5. Run database migrations

If migration files are already committed to the repository, run:

```bash
npx drizzle-kit migrate
```

If you need to generate migration files first:

```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```

---

## 6. Initialize Elasticsearch data

The repository includes an initialization script that creates the `security-alerts` index and inserts sample data.

Run:

```bash
bash init-es/setup-es.sh
```

Verify the index exists:

```bash
curl "http://localhost:9200/_cat/indices?v"
```

Expected output:

```text
health status index            docs.count
yellow open   security-alerts  24
```

---

## 7. Start the application

### Development mode

```bash
npm run start:dev
```

### Production mode

```bash
npm run build
npm run start:prod
```

---

## 8. Run the application with Docker (Optional)

The infrastructure services provided by the technical test are kept separate from the application container.

Build and run the application container:

```bash
docker-compose -f docker-compose.app.yml up --build
```

The application will be available at:

```text
http://localhost:3000
```

---

## 9. API Documentation

Swagger documentation is available at:

```text
http://localhost:3000/docs
```

---

## Troubleshooting

### Elasticsearch index not found

If you encounter:

```text
index_not_found_exception: no such index [security-alerts]
```

Run:

```bash
bash init-es/setup-es.sh
```

and verify:

```bash
curl "http://localhost:9200/_cat/indices?v"
```

---

### Elasticsearch compatibility issues

Ensure the Elasticsearch client library version matches the Elasticsearch server version provided by the infrastructure.

---

### Database connection issues

Verify PostgreSQL is running:

```bash
docker ps
```

and ensure the database connection string in `.env` is correct.
