# Delta Suite — Monorepo

> Système de gestion de crise et d'opérations tactiques  

## Architecture

```
delta-suite/
├── apps/
│   ├── backend/                    # NestJS API
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   └── modules/
│   │   │       └── tracking/       # Module de suivi terrain
│   │   │           ├── tracking.module.ts
│   │   │           ├── tracking.controller.ts
│   │   │           ├── tracking.service.ts
│   │   │           ├── tracking.gateway.ts       # WebSocket Gateway
│   │   │           ├── dto/
│   │   │           │   └── position-report.dto.ts
│   │   │           ├── interfaces/
│   │   │           │   └── tracking.interfaces.ts
│   │   │           └── entities/
│   │   │               └── position.entity.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   └── frontend/                   # React + Vite
│       ├── src/
│       │   ├── main.tsx
│       │   ├── App.tsx
│       │   ├── hooks/
│       │   │   └── useTracking.ts   # Hook WebSocket
│       │   ├── components/
│       │   │   └── MapView.tsx      # Composant carte
│       │   ├── services/
│       │   │   └── tracking.service.ts
│       │   └── types/
│       │       └── tracking.types.ts
│       ├── tsconfig.json
│       └── package.json
│
├── packages/
│   └── shared/                     # Types partagés Backend/Frontend
│       ├── src/
│       │   ├── index.ts
│       │   ├── dto/
│       │   │   └── position-report.dto.ts
│       │   └── enums/
│       │       └── unit-status.enum.ts
│       ├── tsconfig.json
│       └── package.json
│
├── package.json                    # Workspace root
└── tsconfig.base.json
```

## Stack Technique

- **Backend** : NestJS, class-validator, class-transformer, TypeORM, PostGIS
- **Frontend** : React 18, Vite, Leaflet/MapLibre
- **Shared** : DTOs et enums partagés via workspace
- **Transport** : REST + WebSocket (Socket.IO)
- **Validation** : class-validator (backend), zod (frontend)
