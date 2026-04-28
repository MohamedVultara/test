# Wesal

Minimal bilingual B2B wholesale marketplace MVP for 10th of Ramadan factories and retailers.

## Run locally with Docker

```bash
cp .env.example .env
docker compose up -d --build
```

Then open:

http://localhost:3000

## First startup
The app auto-seeds MongoDB on container startup.

## Demo credentials
Admin:
- admin@wesal.local
- Admin@12345

Factory demo users:
- startex@demo.local / Password123!
- cleopatra@demo.local / Password123!
- hegaz@demo.local / Password123!

## Reset database
```bash
docker compose down -v
docker compose up -d --build
```
