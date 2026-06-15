## Description

A simple dashboard application for Security Information and Event Management (SIEM).
The application provides alert search, dashboard aggregation, and IP monitoring capabilities.
Built with NestJS, Drizzle ORM, PostgreSQL, and Elasticsearch.

## Tech Stack

- Backend: NestJS
- ORM: Drizzle ORM
- Database: PostgreSQL
- Search Engine: Elasticsearch

## Architecture

The application is organized using a feature-based modular architecture.

```
src
├── common
│   ├── enums
│   ├── filters
│   ├── repositories
│   └── responses
├── infrastructure
│   ├── database
│   └── elasticsearch
└── modules
    ├── alerts
    ├── dashboard
    └── ip-of-interest
```

Each module is responsible for its own controller, service, DTOs, and repositories.

- NestJS handles HTTP APIs and dependency injection.
- PostgreSQL + Drizzle ORM store structured asset and IP-of-interest data.
- Elasticsearch stores and queries SIEM alert logs.

## Features

### Alert Search

- Filter alerts by:
  - Department
  - Asset risk level
  - Source IP
  - Target IP
  - Severity
  - Alert name
  - Time range
- Pagination
- Sorting

### Dashboard Aggregation

- Retrieve top targeted assets from Elasticsearch.
- Enrich aggregated data with PostgreSQL asset metadata.

### IP of Interest Monitoring

- CRUD operations for monitored IP addresses.
- Soft delete support.
- Search by IP address or reason.
- Filtering, sorting, and pagination.
- Monitor alert activity originating from highlighted IPs.

## Assumptions

- Elasticsearch is always available.
- SIEM events follow a predefined schema.
- The application is intended for a single organization.

## Trade-offs

- Elasticsearch was chosen for fast log search at the cost of additional infrastructure.
- Server-side aggregation increases backend complexity but simplifies the frontend and reduced network overhead.
- NestJS increases boilerplate but provides a structured architecture and dependency injection, which improves maintainability as the application scales.
- Drizzle ORM provides strong type safety and a lightweight abstraction over SQL at the cost of some flexibility compared to writing raw SQL directly. Raw SQL queries can still be used when necessary

## Limitations

- Multi-tenant support is not implemented.
- Dashboard widgets are not user-configurable.
- Authentication is minimal and not production-ready.

## Future Improvements

- Add role-based access control (RBAC).
- Support additional SIEM providers.
- Add real-time event streaming using WebSockets.
- Improve dashboard customization.

## Setup and Running With Docker

Please refer to `SETUP.md`.

## API Documentation

Swagger UI is available after the application starts:

- <http://localhost:3000/docs>
