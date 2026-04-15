# Product Documentation Portal

Full-stack app: **Admin** (JWT, categories, products, document versioning) and **Public** product list + detail with read-only document viewer (PDF/Images).

## Tech Stack

- **Frontend:** React, Vite, Material UI, React Router, Axios, Context API, react-pdf
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, Multer

## Prerequisites

- **Node.js** 18+
- **MongoDB** running locally (or set `MONGODB_URI` in backend `.env`)

## Quick Start (extract zip and run)

### 1. Backend

```bash
cd product-docs-portal/backend
npm install
cp .env.example .env
# Edit .env if needed (default: MongoDB at localhost:27017, PORT 5000)
npm run seed
npm run dev
```

Backend runs at **http://localhost:5000**.

### 2. Frontend

Open a **new terminal**:

```bash
cd product-docs-portal/frontend
npm install
cp .env.example .env
# Optional: set VITE_API_URL=http://localhost:5000/api if not using proxy
npm run dev
```

Frontend runs at **http://localhost:3000**.

### 3. First use

- **Public:** Open http://localhost:3000 — product list (no login).
- **Admin:** http://localhost:3000/admin/signup — create the one-time admin account (e.g. `admin@example.com` / `admin123`), then log in at `/admin/login` and use Dashboard, Categories, Products, Documents.

## Environment

**Backend (`.env`):**

- `PORT` — server port (default 5000)
- `MONGODB_URI` — e.g. `mongodb://localhost:27017/product-docs-portal`
- `JWT_SECRET` — secret for JWT (change in production)
- `UPLOAD_PATH` — directory for uploads (default `./uploads`)

**Frontend (`.env`):**

- `VITE_API_URL` — optional; dev proxy uses `http://localhost:5000/api` via Vite config

## Features

- **Admin:** Signup (one-time), Login, JWT, protected routes, sidebar (Drawer), Dashboard, Categories CRUD, Products (category dropdown, status, last updated), Document upload (PDF/Image, product + type + version, Active/Superseded).
- **Public:** Product list (name, status, category, last updated, doc count), Product detail (name, org, status, disclaimer, summary, document list, version selection, read-only viewer with Current/Superseded banner, footer note). No download/edit.
- **Responsive:** Mobile-first; tables become cards on small screens; drawer collapses; viewer full width.
