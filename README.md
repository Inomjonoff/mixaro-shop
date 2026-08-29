<div align="center">

# 🛍️ Mixaro Shop — Telegram + Web E-Commerce Dropshipping Ecosystem

<p align="center">
  <b>Automated China-to-Uzbekistan Dropshipping Commerce Engine with aiogram 3.x, Telegram Mini App & Order Pipelines</b>
</p>

[![Live Demo](https://img.shields.io/badge/Live_Portfolio-naimjon.vercel.app-8A2BE2?style=for-the-badge&logo=vercel&logoColor=white)](https://naimjon.vercel.app/#projects)
[![Python 3.11+](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![aiogram 3.x](https://img.shields.io/badge/aiogram-3.x-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white)](https://aiogram.dev)
[![Telegram Mini App](https://img.shields.io/badge/Telegram_Mini_App-Ready-2481CC?style=for-the-badge&logo=telegram&logoColor=white)](https://core.telegram.org/bots/webapps)
[![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docker.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

</div>

---

## 📌 Executive Summary

Manual dropshipping management via direct chat messages and spreadsheets causes customer drop-off and inventory errors. **Mixaro Shop** unites:
1. An **aiogram 3.x Telegram Bot** for real-time order alerts and tracking.
2. A touch-first **Telegram Mini App (TMA)** visual catalog with multi-item cart.
3. An automated **order pipeline** connecting warehouse tracking with customer status updates.

---

## 🌟 Key Capabilities

| Capability | Description |
| :--- | :--- |
| 📱 **Telegram Mini App Cart** | Fast, responsive touch catalog opening directly inside Telegram without external redirects. |
| 🤖 **Automated Order Dispatch** | Async order creation with instant Telegram confirmation and order tracking numbers. |
| 🔄 **China-to-Tashkent Tracking** | Batch status updates (e.g. *In Transit*, *Customs Cleared*, *Arrived in Tashkent*). |
| 📊 **Admin Analytics Suite** | Real-time dashboards displaying sales volumes, top-selling categories, and profit margins. |
| 🐳 **Docker-Ready Deploy** | Single-command deployment with isolated PostgreSQL, Redis, and Python bot containers. |

---

## 🛠️ System Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│                 Telegram Client (Mobile / Desktop)          │
│  ├── Telegram Bot Interface (aiogram 3.x keyboards & alerts)│
│  └── Telegram Mini App (Touch WebApp Catalogue & Cart)      │
└──────────────────────────────┬──────────────────────────────┘
                               │ (HTTPS Webhook / WebApp Data)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                 Python E-Commerce Backend Engine            │
│  ├── /bot/handlers      → Commands, Callbacks, FSM States   │
│  ├── /bot/middlewares   → User Authentication, Throttling   │
│  └── /ecommerce/api     → Catalog, Orders, Inventory CRUD   │
└──────────────────────┬──────────────────────┬───────────────┘
                       │                      │
                       ▼                      ▼
┌───────────────────────────────┐   ┌─────────────────────────┐
│     PostgreSQL Database       │   │       Redis Cache       │
│  - Products & Categories      │   │  - Temporary Cart Data  │
│  - Orders & Shipping Logs     │   │  - FSM User State Storage│
│  - Customers & Admin Roles    │   │  - Rate Limit Throttling│
└───────────────────────────────┘   └─────────────────────────┘
```

---

## 📂 Project Structure

```
mixaro-shop/
├── tgbot/                      # Telegram Bot (aiogram 3.x)
│   ├── handlers/               # Command & message handlers
│   ├── keyboards/              # Inline & Reply keyboards
│   ├── middlewares/            # Rate limiting & auth
│   └── states/                 # Finite State Machine definitions
├── ecommerce/                  # Backend & Catalog Engine
│   ├── models/                 # Database models
│   └── services/               # Order & inventory business logic
├── docker-compose.yml          # Multi-container orchestration
├── ARCHITECTURE.md             # System architecture & database specs
├── PROMPTS.md                  # E-commerce AI prompts & bot instructions
├── ROADMAP.md                  # Development phases & milestones
└── README.md                   # Project documentation
```

---

## 🚀 Quick Start Guide

### 1. Configure Environment

```bash
cp .env.example .env
# Fill in BOT_TOKEN, POSTGRES_PASSWORD, and REDIS_HOST
```

### 2. Launch with Docker Compose

```bash
docker-compose up -d --build
```

---

## 📖 Documentation

- 🛒 **[ARCHITECTURE.md](ARCHITECTURE.md)** — Detailed database schema, state machines, and TMA communication flow.
- 🤖 **[PROMPTS.md](PROMPTS.md)** — Prompts for automated 1688 product localization and customer support bots.
- 🗺️ **[ROADMAP.md](ROADMAP.md)** — Step-by-step roadmap to full release.

---

## 👨‍💻 Author

**Naimjon Inomjonov**  
*Python Backend & AI Automation Developer*  
- 🌐 **Portfolio**: [naimjon.vercel.app](https://naimjon.vercel.app)
- 🐙 **GitHub**: [@Inomjonoff](https://github.com/Inomjonoff)
- 💬 **Telegram**: [@Naimjon_Inomjonov](https://t.me/Naimjon_Inomjonov)
- 📧 **Email**: [naiminomjonov@gmail.com](mailto:naiminomjonov@gmail.com)

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).
