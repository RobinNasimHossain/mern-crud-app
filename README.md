# MERN Product CRUD

A simple full-stack CRUD app for managing products, built with **MongoDB**,
**Express**, **React** (Vite), and **Node.js**. No authentication — focused on
the core CRUD flow (list, detail, create, update, delete).

## Project structure

```
mern-crud-app/
├── client/           # React + Vite frontend
│   ├── src/
│   │   ├── api/      # Axios client
│   │   ├── pages/    # Route-level screens
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── vite.config.js
└── server/           # Express + Mongoose backend
    └── src/
        ├── config/db.js
        ├── controllers/productController.js
        ├── models/Product.js
        ├── routes/productRoutes.js
        └── index.js
```

## Prerequisites

- Node.js 18+
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or a connection
  string in `server/.env`).

## Getting started

```bash
# 1. Install dependencies
cd server && npm install
cd ../client && npm install

# 2. Configure the backend
cd ../server
cp .env.example .env
# edit .env if you need a different PORT or MONGO_URI

# 3. Start the backend (http://localhost:5000)
npm run dev

# 4. In another terminal, start the frontend (http://localhost:5173)
cd ../client
npm run dev
```

The Vite dev server proxies `/api/*` to `http://localhost:5000`, so the
frontend can call the API with relative URLs.

## API

| Method | Path                  | Description              |
| ------ | --------------------- | ------------------------ |
| GET    | `/api/health`         | Health check             |
| GET    | `/api/products`       | List products (supports `?search=`, `?category=`, `?sort=price_asc\|price_desc\|name_asc`) |
| GET    | `/api/products/:id`   | Get a single product     |
| POST   | `/api/products`       | Create a product         |
| PUT    | `/api/products/:id`   | Update a product         |
| DELETE | `/api/products/:id`   | Delete a product         |

### Product schema

```json
{
  "name": "string (required, max 120)",
  "description": "string (optional, max 2000)",
  "price": "number (required, >= 0)",
  "category": "string (default: 'general')",
  "stock": "number (default: 0, >= 0)",
  "imageUrl": "string (optional URL)"
}
```

### Example

```bash
curl -X POST http://localhost:5000/api/products \
  -H 'Content-Type: application/json' \
  -d '{"name":"Blue T-Shirt","price":19.99,"stock":25,"category":"apparel"}'
```

## Scripts

### Server (`server/`)

- `npm run dev` — start Express with nodemon auto-reload
- `npm start` — start Express (production)
- `npm run lint` — ESLint

### Client (`client/`)

- `npm run dev` — start Vite dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build
- `npm run lint` — ESLint

## Deploy to Vercel

This repo is pre-configured as a Vercel monorepo (static client + serverless
Express API):

- `vercel.json` — install + build + rewrite `/api/*` to `api/index.js`
- `api/index.js` — exports the Express app as a serverless function
- `package.json` (root) — declares the serverless function's dependencies

### Steps

1. Sign in at https://vercel.com and click **Add New → Project**.
2. Import `RobinNasimHossain/mern-crud-app`.
3. Framework preset: **Other** (leave build/output fields alone — `vercel.json`
   handles them).
4. Add an environment variable:
   - `MONGO_URI` → your MongoDB Atlas connection string, e.g.
     `mongodb+srv://USER:PASS@cluster.xxx.mongodb.net/mern_crud_app?retryWrites=true&w=majority`
5. Click **Deploy**. Vercel will build the client, deploy `api/index.js` as a
   serverless function, and rewrite `/api/*` into it.

> In MongoDB Atlas, under **Network Access**, add `0.0.0.0/0` (or Vercel's IP
> ranges) so the function can connect.

## License

MIT
