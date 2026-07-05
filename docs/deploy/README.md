# Deployment

## App Deployment Paths

- `admin`: Node.js shared server, typically deployed to a cloud provider or as a Firebase Function/App Engine.
- `landing`: Flutter web static build on Firebase Hosting.
- `dvoGPT`: Next.js frontend, consuming the `admin` API.
- `petpass`: Flutter app manual release.

## Build Commands

### Admin
```bash
cd admin && npm run build
```

### Landing
```bash
dart run melos run build:landing:web
```

### dvoGPT
```bash
cd apps/dvogpt && npm run build
```

## Config Injection

- Flutter apps: Inject client-safe values with `--dart-define-from-file`.
- Node apps: Use environment variables or `.env` files in the deployment environment.
