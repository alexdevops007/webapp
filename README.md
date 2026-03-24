# BONGISA — collecter, prouver, sécuriser, relancer

Implémentation **frontend + backend** d'un MVP BONGISA basé sur un moteur commun multi-verticales (School, Rent, Health, cotisations, marchands, recouvrement léger).

## Stack

- **Frontend**: Vue 3 + Vite + Pinia
- **Backend**: Node.js + TypeScript + Express
- **DB cible**: PostgreSQL (schéma fourni)
- **Queue cible**: Redis + BullMQ (hooks préparés côté backend)

## Écrans livrés (39 routes)

- Public: 4
- Back-office métier: 16
- Portail client PWA: 7
- App agent terrain: 8
- Admin plateforme: 4

Les routes sont définies dans `src/config/screens.js` et alimentent automatiquement la navigation et les pages.

## Frontend

```bash
npm install
npm run dev
```

## Backend

```bash
cd backend
npm install
npm run dev
```

API base URL: `http://localhost:8080/api/v1`

## Endpoints clés

- `GET /health`
- `POST /auth/login`
- `POST /payment-intents`
- `POST /payment-intents/:id/events`
- `GET /receipts/:reference/verify`
- `POST /offline-sync/push`
- `GET /reconciliation/batches/current`
- `POST /notifications/reminders/run`

## Schéma PostgreSQL

Le schéma SQL complet est dans `backend/db/schema.sql` et couvre:

- organizations
- users
- roles_permissions
- customers
- obligations
- installments
- payment_intents
- payment_events
- journal_entries
- receipts
- agents
- reconciliation_batches
- notification_events
- audit_logs
- idempotency_keys
- offline_sync_queue

## Notes

- Le backend inclut un ledger double-entrée simplifié, idempotency keys, event journal append-only, génération/validation de reçus signés, et simulation de relances.
- Le code est prêt pour brancher PostgreSQL/Redis/R2/WhatsApp provider en remplaçant les repositories in-memory.
