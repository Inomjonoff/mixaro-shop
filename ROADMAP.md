# Mixaro Shop — Development Roadmap

## Phase 1: Core Bot & Architecture (Completed)
- [x] Docker Compose with PostgreSQL & Redis.
- [x] aiogram 3.x project structure.
- [x] E-commerce data schema (Products, Categories, Orders, Cart).

## Phase 2: Telegram Mini App (TMA) Integration (Current Focus)
- [ ] Connect HTML5/JS Mini App frontend to Telegram WebApp SDK (`Telegram.WebApp.ready()`).
- [ ] Implement cart state synchronization with Redis session.
- [ ] Send web_app_data back to aiogram bot upon checkout.

## Phase 3: Payment & Admin Automation
- [ ] Integrate local payment verification (receipt upload or Click/Payme webhook).
- [ ] Admin dashboard for order tracking and batch status updates.
- [ ] Automated customer broadcast updates (e.g. "Order arrived in Tashkent").

## Phase 4: Production Deployment
- [ ] Deploy Docker containers to VPS / Railway.
- [ ] Configure HTTPS domain & Telegram Webhooks.
