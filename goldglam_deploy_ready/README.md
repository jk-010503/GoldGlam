
# GoldGlam – Jewelry E‑Commerce (Premium Edition)

## Tech
- Frontend: React + TailwindCSS + Framer Motion
- Backend: Node.js + Express + MongoDB (Mongoose)

## Structure
- `client/` – React app with required pages: Landing, Products, Cart, Order
- `server/` – Express API with `/api/products` + seed script
- `client/src/assets/products.json` – Provided dataset

## Quick Start
```bash
# from project root
npm install           # installs client and server deps
npm run dev           # starts client and server (concurrently)
```

### Backend
- Configure `.env` in `server/` (optional):
```
MONGO_URI=mongodb://127.0.0.1:27017/goldglam
PORT=4000
```
- Seed DB with the provided dataset:
```bash
npm --prefix server run seed
```

### Notes
- Tailwind config is prewired; Google Fonts (Inter + Playfair Display) included.
- All pages are mobile‑first and accessible.
- Products page supports search, category filter, and sort.
