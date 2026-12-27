# FamilyTree

Eine lokal laufende Stammbaum-Anwendung. Das Grundsetup besteht aus:

- React und TypeScript für die Weboberfläche
- NestJS und TypeScript für die API
- PostgreSQL und Prisma für die Datenbank
- Docker Compose für den lokalen Betrieb

## Start

Voraussetzung ist Docker Desktop mit Docker Compose.

```sh
docker compose up --build
```

Danach ist die Anwendung unter <http://localhost:8080> erreichbar. Die Weboberfläche ist an `127.0.0.1` gebunden; die API und Datenbank sind nur im Docker-Netzwerk erreichbar.

Mit `docker compose down` werden die Container beendet. Die Datenbank bleibt in einem Docker-Volume erhalten. Zum vollständigen Löschen der lokalen Datenbank kann dieses Volume gezielt entfernt werden:

```sh
docker compose down --volumes
```

## Projektstruktur

```text
apps/
  backend/   NestJS-API, Prisma-Schema und Migrationen
  frontend/  React-Weboberfläche
docker-compose.yml
```

Die aktuelle Oberfläche enthält eine interaktive Beispielansicht des Stammbaums. Die Beispieldaten sind statisch und dienen nur als Ausgangspunkt für die spätere API-Anbindung.

## Entwicklung ohne Docker

Die vollständige Anwendung wird für den lokalen Betrieb über Docker Compose gestartet, da die API eine PostgreSQL-Datenbank benötigt. Die Projekte können separat gebaut werden:

```sh
(cd apps/backend && npm ci && npm run build)
(cd apps/frontend && npm ci && npm run build)
```

Für lokale Änderungen im Container kann Compose mit `docker compose up --build` erneut gestartet werden.
