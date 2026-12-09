# Docker Setup

This repository can be run as a three-container stack:

| Service | Image | Purpose | Host URL |
|---|---|---|---|
| `frontend` | Nginx + React build | Serves the UI, proxies `/api/*` to the backend | http://localhost:3000 |
| `backend` | Spring Boot 3.3 / Java 21 | REST API | http://localhost:8080 |
| `db` | PostgreSQL 16 | Persistent database | internal only |

## Files added

- `docker-compose.yml` (repository root)
- `TrackMyFin_Backend/Dockerfile` + `.dockerignore`
- `TrackMyFin_UI/Dockerfile` + `nginx.conf` + `.dockerignore`
- `.env.example`

## Quick start

```powershell
cd E:\Fintech-main\Fintech-main

# Optional: create your own environment file
Copy-Item .env.example .env

docker compose up --build -d
docker compose ps
```

Open http://localhost:3000 and register/login.

Health checks:

```powershell
curl http://localhost:8080/api/health
# {"service":"Finance Tracker API","version":"1.0.0","status":"UP",...}
```

## Configuration

Edit `.env` (or export the variables) before starting:

- `GEMINI_API_KEY` – optional; enables bill/voice AI extraction.
- `JWT_SECRET` – replace the default with a long random value in any real deployment.
- `POSTGRES_*` – database name, user, and password.
- `BACKEND_PORT` / `FRONTEND_PORT` – host ports.

> The UI currently has the backend URL hardcoded as `http://localhost:8080/api`
> in `TrackMyFin_UI/src/services/apiService.ts` and a few helper/component files.
> Keep `BACKEND_PORT=8080` (the default) unless you also update those URLs.

## Common commands

```powershell
# Start (detached)
docker compose up --build -d

# Follow logs
docker compose logs -f backend
docker compose logs -f frontend

# Stop containers (keeps database data)
docker compose down

# Stop and delete the database volume
docker compose down -v

# Rebuild after code changes
docker compose up --build -d

# Open a shell in the backend container
docker compose exec backend sh

# Connect to PostgreSQL
docker compose exec db psql -U finance -d financetracker
```

## Persistence

PostgreSQL data is stored in the `postgres_data` named volume. The backend
creates/updates tables automatically via `SPRING_JPA_HIBERNATE_DDL_AUTO=update`,
and default categories are seeded on first startup.

## Using H2 instead of PostgreSQL (development)

The backend image contains the H2 driver. To run it without the `db` service,
remove the three `SPRING_DATASOURCE_*` variables and `SPRING_JPA_HIBERNATE_DDL_AUTO`
from the `backend` service (or override them to an H2 URL), then start only the
backend and frontend. Data will be in-memory and lost when the container stops.

## Production notes

- Put the frontend behind a TLS-terminating reverse proxy (Caddy, Traefik, nginx).
- Replace `JWT_SECRET` and database credentials; do not commit `.env`.
- The backend CORS allow-list currently targets `localhost:3000-3002`
  (`SecurityConfig.java`). Add your public origin there if you expose the API directly.
- Images are multi-stage and run as a non-root user (`appuser`) in the backend.
