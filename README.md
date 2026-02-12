# Scalable E-Commerce Backend (NestJS + GraphQL + REST)

Backend e-commerce yang skalabel menggunakan NestJS, mendukung dual endpoint (REST & GraphQL), autentikasi JWT dengan refresh token, RBAC, caching Redis, dan integrasi database menggunakan Prisma (PostgreSQL).

## Fitur Utama

- **Auth**: JWT Access & Refresh Token, Role-Based Access Control (Admin/User).
- **Products & Inventory**: Manajemen produk dan stok otomatis.
- **Cart**: Sistem keranjang belanja per user.
- **Orders & Payment**: Proses checkout dari cart menjadi order dan simulasi pembayaran.
- **Dual API**: REST API (Swagger) + GraphQL API (Apollo).
- **Scalability**: Caching menggunakan Redis untuk performa tinggi.
- **Database**: Prisma ORM dengan PostgreSQL.

## Tech Stack

- **Framework**: NestJS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Caching**: Redis
- **API**: REST (Swagger) & GraphQL (Apollo)
- **Auth**: Passport JWT

## Persiapan & Instalasi

### 1. Prasyarat
Pastikan Anda sudah menginstal:
- [Node.js](https://nodejs.org/) (v16+)
- [Docker](https://www.docker.com/) (Opsional, untuk PostgreSQL & Redis)
- [PostgreSQL](https://www.postgresql.org/)
- [Redis](https://redis.io/)

### 2. Instalasi Dependensi
```bash
npm install
```

### 3. Konfigurasi Environment
Buat file `.env` di root direktori (sudah dibuat otomatis jika mengikuti panduan ini):
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecommerce_db?schema=public"
JWT_ACCESS_SECRET="your-access-token-secret"
JWT_REFRESH_SECRET="your-refresh-token-secret"
JWT_ACCESS_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"
REDIS_HOST="localhost"
REDIS_PORT=6379
```

### 4. Setup Database (Prisma)
Jalankan migrasi database:
```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5. Menjalankan Aplikasi
```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

## Dokumentasi API

- **REST API (Swagger)**: `http://localhost:3000/api`
- **GraphQL Playground**: `http://localhost:3000/graphql`

## Struktur Folder
- `src/auth`: Autentikasi, Guard, Strategy, Decorator.
- `src/users`: Manajemen User.
- `src/products`: Modul Produk & Inventory.
- `src/cart`: Modul Keranjang Belanja.
- `src/orders`: Modul Pesanan & Pembayaran.
- `src/prisma`: Service Database.
- `src/redis`: Konfigurasi Caching.
