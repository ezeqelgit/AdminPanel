# AdminPanel

Pet-проект админ-панели: посты с тегами и картинками, список участников, поиск по members/tags.

**Стек:** React + Vite + Redux Toolkit · NestJS + TypeORM + PostgreSQL · shared DTO · Docker Compose

## Быстрый старт

Нужны Docker и Docker Compose.

```bash
docker compose up --build
```

| Сервис | URL |
|--------|-----|
| Web | http://localhost:5173 |
| API | http://localhost:3000/api |
| Swagger | http://localhost:3000/api/docs |

Миграции применяются при старте Nest (`migrationsRun`). Compose поднимает Postgres, API и фронт (dev-режим).

### Демо-админ

Сидится автоматически при старте сервера:

| | |
|--|--|
| Login | `admin` |
| Password | `admin123` |

Обычный пользователь — через **Sign up**. Админ может удалять members/tags; автор или админ — править/удалять посты.

## Что умеет

- JWT в **httpOnly** cookie + Nest `JwtAuthGuard` (user не передаётся из тела запроса)
- CRUD постов (multipart, до 3 изображений), пагинация
- Members / Tags со **серверным** search и infinite scroll
- TypeORM-миграции, FK `posts.authorID → users.id` (`ON DELETE CASCADE`)
- Shared-пакет DTO/constants между `web` и `server`

## Структура

```
AdminPanel/
├── web/          # React (Vite)
├── server/       # NestJS API
├── shared/       # DTO, enums, utils
├── cdn/uploads/  # загруженные изображения
└── docker-compose.yml
```

## Локальный запуск без полного Compose

Postgres всё равно удобно держать в Docker:

```bash
docker compose up -d postgres
```

```bash
# server
cd server
cp .env.example .env
npm install
npm run start:dev
```

```bash
# web (прокси /api → localhost:3000)
cd web
npm install
npm run dev
```

Переменные сервера — в `server/.env.example` (`DATABASE_*`, `JWT_*`, `ADMIN_*`, `CORS_ORIGIN`).

## Скриншоты

Добавь сюда 2–3 кадра UI (логин, лента постов, members/tags) — для портфолио это сильно помогает.

```md
![Posts](docs/screenshots/posts.png)
![Members](docs/screenshots/members.png)
![Tags](docs/screenshots/tags.png)
```
