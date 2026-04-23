# Лабораторна робота №6 — варіант 18

Стек за завданням: **NestJS + Mailjet API (SDK/HTTP) + Tailscale Funnel**.

## 1. Встановлення
```bash
npm install
```

## 2. Налаштуй змінні середовища
Скопіюй `.env.example` у `.env`:
```bash
cp .env.example .env
```

Заповни:
- `MJ_APIKEY_PUBLIC`
- `MJ_APIKEY_PRIVATE`
- `MAIL_FROM` — підтверджений sender у Mailjet
- `MAIL_TO` — твоя пошта, куди прийде лист

## 3. Запуск
```bash
npm run start:dev
```

Сайт відкриється тут:
- `http://localhost:3000`

## 4. Тест форми
Заповни форму на сайті й натисни кнопку.
Лист прийде на `MAIL_TO`.

## 5. Tailscale Funnel
Після запуску сервера відкрий новий термінал і виконай:
```bash
tailscale up
```
Потім:
```bash
tailscale funnel 3000
```

Після цього Tailscale покаже публічний HTTPS URL.

## 6. Що показувати на захисті
- сайт на `GET /`
- роботу форми `POST /api/contact`
- лист у пошті
- публічний URL через Tailscale Funnel
