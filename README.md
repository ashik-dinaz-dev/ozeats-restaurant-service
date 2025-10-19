# OzEats — Restaurant Service

Simple Express microservice that manages restaurants in memory.

## Tech
- Node.js (CommonJS), Express
- Jest + Supertest
- Docker (node:20-alpine)
- GitHub Actions CI (Node 20 + tests + Docker build)

## Endpoints
- POST /v1/restaurants
- GET /v1/restaurants/:id
- PUT /v1/restaurants/:id
- GET /v1/restaurants

## Run locally
```bash
npm run dev