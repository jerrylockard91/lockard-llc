# Docker Setup for Landing App

## Overview

The landing app is containerized as a multi-stage Docker build that compiles a Flutter web application and serves it via nginx.

## Building

### Using Docker Compose (Recommended)

1. Copy the environment template:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` with your configuration values

3. Build and run:
   ```bash
   docker compose up --build
   ```

   Access the app at `http://localhost`

### Using Docker Directly

```bash
docker build -t landing:latest \
  --build-arg LOCKARD_APP_NAME="Lockard Landing" \
  --build-arg LOCKARD_DOMAIN="example.com" \
  --build-arg LOCKARD_API_BASE="https://api.example.com" \
  --build-arg FIREBASE_API_KEY="your-key" \
  --build-arg FIREBASE_AUTH_DOMAIN="your-domain" \
  --build-arg FIREBASE_PROJECT_ID="your-project-id" \
  --build-arg FIREBASE_STORAGE_BUCKET="your-bucket" \
  --build-arg FIREBASE_MESSAGING_SENDER_ID="your-sender-id" \
  --build-arg FIREBASE_APP_ID="your-app-id" \
  --build-arg FIREBASE_MEASUREMENT_ID="your-measurement-id" \
  --build-arg FIREBASE_DATABASE_URL="your-db-url" \
  .
```

Then run:
```bash
docker run -p 80:80 --name landing landing:latest
```

## Environment Variables

All Flutter compile-time configuration is passed via build arguments:

- `LOCKARD_APP_NAME` - Application display name
- `LOCKARD_DOMAIN` - Domain for the landing site
- `LOCKARD_API_BASE` - Base URL for backend API
- `FIREBASE_*` - Firebase SDK configuration

See `.env.example` for a complete template.

## Health Checks

The container includes a health check that verifies nginx is serving the app:

```bash
docker inspect --format='{{.State.Health.Status}}' landing
```

Expected output: `healthy`

## Container Features

- **Multi-stage build**: Separates Flutter compilation from runtime execution (smaller final image)
- **Nginx runtime**: Lightweight, production-grade HTTP server
- **Health checks**: Automatic detection of container failures
- **Auto-restart**: Configured to restart on failure unless explicitly stopped
- **Static asset caching**: 7-day cache headers for JS, CSS, images

## File Structure

- `Dockerfile` - Multi-stage build configuration
- `docker-compose.yml` - Orchestration with environment variable support
- `.dockerignore` - Optimizes build context (excludes native builds, IDE files, etc.)
- `.env.example` - Environment variable template
- `nginx.conf` - Nginx server configuration with SPA routing

## Common Commands

```bash
# View container logs
docker compose logs -f landing

# Execute command in running container
docker compose exec landing sh

# Build without cache
docker compose build --no-cache

# Stop and remove
docker compose down

# View health status
docker inspect --format='{{json .State.Health}}' landing | jq .

# Check nginx status inside container
docker compose exec landing nginx -t
```

## Performance Notes

- **Build time**: 5-10 minutes (Flutter dependency download + compilation)
- **Image size**: ~100MB (Flutter build + nginx alpine base)
- **Runtime memory**: ~50-100MB typical (nginx baseline)

## Troubleshooting

### Build fails with "Flutter not found"
The build image `ghcr.io/cirruslabs/flutter:stable` may be unavailable. Update the FROM line in Dockerfile or ensure Docker has internet access.

### Health check fails (container restarting)
```bash
docker compose logs landing
docker inspect landing | grep -A 10 Health
```

### Nginx configuration error
Validate nginx config:
```bash
docker compose exec landing nginx -t
```

### Port already in use
Change the port mapping in `docker-compose.yml`:
```yaml
ports:
  - "8080:80"  # Use 8080 instead
```

## Next Steps

- Use `docker compose logs -f` to monitor deployment
- Configure HTTPS by updating `nginx.conf` and adding SSL certificates
- Add CI/CD integration to rebuild on code changes
- Push to registry: `docker tag landing:latest myregistry/landing:latest && docker push myregistry/landing:latest`
