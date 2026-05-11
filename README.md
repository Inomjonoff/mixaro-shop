# Mixaro Shop

Mixaro Shop is a combined system:

- `tgbot`: Telegram bot, admin panel, public catalog API
- `ecommerce`: Next.js storefront connected to the bot backend

## Verified state

- Web production build passes
- Bot Python code compiles
- Root Docker Compose config parses correctly

## Important runtime note

The bot dependencies are pinned for Python 3.11. On this machine only Python 3.14 is installed, and `asyncpg` / `pydantic-core` fail to build under 3.14. For a stable bot runtime, use one of these:

1. Install Python 3.11 locally and run the bot with that interpreter.
2. Start Docker Desktop and run the full stack with Docker Compose.

## Recommended run path

### Option 1: Docker

1. Start Docker Desktop
2. Copy `.env.example` to `.env`
3. Fill `TOKEN`, `OWNER_ID`, and `BOT_USERNAME`
4. Run:

```bash
docker compose up --build
```

Services:

- Web: `http://localhost:3000`
- Bot admin/public API: `http://localhost:9090`

### Option 2: Local

Requirements:

- Python 3.11 for `tgbot`
- Node.js for `ecommerce`
- PostgreSQL
- Redis

Web:

```bash
cd ecommerce
npm install
npm run build
npm run start
```

Bot:

```bash
cd tgbot
python3.11 -m venv .venv
.venv\Scripts\python.exe -m pip install -r requirements.txt
.venv\Scripts\python.exe run.py
```

## Environment files

- Root stack: `.env.example`
- Web only: `ecommerce/.env.example`
- Bot only: `tgbot/.env.example`
