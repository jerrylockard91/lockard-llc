# Development

## Repo Tooling

### Flutter workspace (`landing` + `petpass`)

Prerequisites: Flutter SDK, Dart SDK, Melos.

Daily workflow:
1. `dart pub get`
2. `dart run melos run get`
3. `dart run melos run analyze`

### Node.js workspace (`admin` + `apps/dvogpt`)

Prerequisites: Node.js 20+, npm.

Daily workflow:
1. `npm install` (from root)
2. `npm run dev -w admin` (starts shared server)
3. `cd apps/dvogpt && npm run dev` (starts frontend)

## Configuration Model

### Admin & dvoGPT

- `admin/.env`: Database and API keys for the shared server.
- `apps/dvogpt/.env.local`: Frontend-specific environment variables.

### Flutter / landing

- `firebase/config/apps/landing/.env.example`
- `apps/landing/lib/firebase_options.dart` (generated)
