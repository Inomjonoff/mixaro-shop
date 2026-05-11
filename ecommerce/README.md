# Mixaro Shop Web

Mixaro Shop web is a storefront connected to the Telegram bot backend.

## What it does

- Reads the live catalog from the bot public API
- Lets users browse products on the web
- Sends ordering, cart, wallet, and support flows back to Telegram

## Environment

Create `.env.local` from `.env.example`.

```env
NEXT_PUBLIC_MIXARO_API_URL=http://127.0.0.1:9090
NEXT_PUBLIC_MIXARO_BOT_USERNAME=your_bot_username
```

## Run

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run start
```

The bot admin/public API must be running and reachable at `NEXT_PUBLIC_MIXARO_API_URL`.
