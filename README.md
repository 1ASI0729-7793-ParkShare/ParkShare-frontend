# ParkShare — Frontend

**ParkShare** is a parking-sharing marketplace that connects **drivers** looking for a parking spot with **owners** who rent out their garages or parking spaces. This repository contains the Angular web application, built with Domain-Driven Design and integrated with the ParkShare Spring Boot backend.

🔗 **Live demo:** [1asi0729-7793-parkshare.github.io/ParkShare-frontend](https://1asi0729-7793-parkshare.github.io/ParkShare-frontend/)

> Academic project — course *Desarrollo de Aplicaciones Open Source* (1ASI0729, NRC 7793), Universidad Peruana de Ciencias Aplicadas (UPC).

---

## ✨ Features

### 🚗 Driver
- Search parking spaces with filters and an **interactive map** (Leaflet).
- Step-by-step **reservation flow**.
- **Reservation history** with total stays, hours parked, total spent and status filters.
- Profile with vehicle data and **identity / license verification documents**.
- Incident reporting.

### 🏠 Owner
- **Dashboard** with KPIs, weekly income and recent activity (calculated by the backend).
- Parking-space management: create, edit, availability, pricing and publication status.
- Booking request management (accept / reject).
- **Earnings** and payout tracking.
- Incident and **emergency alerts** management.

### 🌐 Cross-cutting
- Authentication (sign-in / sign-up) with **role-based route guards** (`ROLE_DRIVER`, `ROLE_OWNER`).
- Reputation, ratings and notifications.
- **Internationalization**: Spanish / English.
- Photo upload (multipart) to the backend.

## 🏗️ Architecture

The app follows **Domain-Driven Design** with *screaming architecture*: each folder is a bounded context, and each context has four layers.

```text
src/app/
├── iam/                         # Identity & access management
├── profile/
├── booking/
├── parking-space-management/
├── payments/
├── reputation-notifications/
├── incident-reporting/
├── emergency-alerts/
├── report-analytics/
└── shared/

<bounded-context>/
├── domain/model/     # Immutable entities and business rules (framework-free)
├── application/      # Signal-based stores, ports and repository abstractions
├── infrastructure/   # HTTP services, endpoints, assemblers, API responses
└── presentation/     # Views, components and lazy-loaded routes
```

Key decisions (full detail in [`docs/adrs.md`](docs/adrs.md)):
- **Signals** for application state management.
- **Assembler pattern** to map API responses to domain entities.
- **Repository / port abstractions** in the application layer (HTTP and in-memory implementations).
- **Standalone components** and **lazy loading** per bounded context.
- **Angular Material 3** theming.

## 🛠️ Tech stack

| Category | Technology |
|---|---|
| Framework | Angular 22 (standalone components, signals) |
| Language | TypeScript (strict mode, ES2022) |
| UI | Angular Material 3, Angular CDK |
| Maps | Leaflet |
| i18n | @ngx-translate |
| Reactive | RxJS |
| Testing | Vitest + jsdom |
| Mock API | json-server |
| Code quality | Prettier, EditorConfig |
| CI/CD | GitHub Actions → GitHub Pages |
| Backend | Spring Boot REST API (Render) + PostgreSQL (Neon) |

## 🚀 Getting started

**Requirements:** Node.js 22+, npm

```bash
git clone https://github.com/1ASI0729-7793-ParkShare/ParkShare-frontend.git
cd ParkShare-frontend
npm install
```

### Run against the mock API

```bash
npm run api     # json-server on http://localhost:3000
npm start       # Angular dev server on http://localhost:4200
```

### Run against the deployed backend

The production environment (`src/environments/environment.ts`) points to the ParkShare Platform API:

```text
https://parkshare-platform.onrender.com/api/v1
```

## 📜 Scripts

| Command | Description |
|---|---|
| `npm start` | Starts the development server |
| `npm run build` | Production build in `dist/` |
| `npm test` | Runs unit tests with Vitest |
| `npm run api` | Starts the mock REST API (`db.json`) |

## 🧪 Testing

Unit tests cover domain entities, application stores, validators and presentation components:

```bash
npm test
```

## 🔄 CI/CD

Every push to `main` triggers the GitHub Actions workflow (`.github/workflows/deploy.yml`). The workflow:
1. Installs dependencies with `npm ci`.
2. Builds the production configuration.
3. Adds an SPA fallback (`404.html`).
4. Deploys to **GitHub Pages**.

## 📚 Documentation

- [Architectural Decision Records](docs/adrs.md)
- [User stories](docs/user-stories.md)
- [Class diagram](docs/class-diagram.puml)
- [Changelog](CHANGELOG.md)
- [Contributing guide](CONTRIBUTING.md)

## 👥 Team

Developed by the **ParkShare** team — UPC, 2026.
