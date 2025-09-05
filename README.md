# Sistem inventory & Pengguna Berbasis Microservices

Ini adalah proyek backend lengkap yang mengimplementasikan arsitektur microservices untuk sistem manajemen inventory dan otentikasi pengguna. Proyek ini dibangun dari nol menggunakan Node.js, TypeScript, Express.js, dan Prisma ORM.

## Gambaran Arsitektur

Proyek ini menggunakan struktur **Monorepo**, di mana beberapa service independen berada dalam satu repositori Git yang sama.

/proyek-inventory/
└── services/
├── inventory-service/  <-- Mengelola produk, kategori, brand, dan stok.
└── user-service/       <-- Mengelola pengguna, registrasi, login, dan izin akses.

### Layanan (Services):
1.  **Inventory Service (Port 3001)**: Bertanggung jawab atas semua logika bisnis yang terkait dengan produk. Ini adalah API CRUD yang matang dengan fitur-fitur canggih.
2.  **User Service (Port 3002)**: Bertindak sebagai pusat otentikasi dan otorisasi. Service lain akan berkomunikasi dengannya untuk memvalidasi pengguna dan izin akses mereka.

## Fitur Utama

### Arsitektur & Fungsionalitas Umum
- **Monorepo**: Manajemen kode yang terpusat untuk beberapa service.
- **Microservices**: Dua service independen yang berjalan di port berbeda dengan database terpisah.
- **Komunikasi Antar-Service**: `InventoryService` melakukan panggilan API ke `UserService` untuk mengamankan endpoint-nya.
- **TypeScript**: Type safety di seluruh proyek.

### User Service (`:3002`)
- ✅ Registrasi Pengguna dengan **Password Hashing** (`bcryptjs`).
- ✅ Login Pengguna dan pembuatan **JSON Web Token (JWT)**.
- ✅ **Authentication Middleware** untuk melindungi endpoint.
- ✅ **Authorization Middleware** berbasis peran (`ADMIN` vs. `USER`).
- ✅ Endpoint `GET /me` untuk mendapatkan profil pengguna yang sedang login.
- ✅ Endpoint `GET /users` yang hanya bisa diakses oleh `ADMIN`.

### Inventory Service (`:3001`)
- ✅ CRUD penuh untuk Produk, Kategori, dan Brand.
- ✅ **Pagination** pada endpoint `GET /products`.
- ✅ **Pencarian (Search)** & **Filtering** pada endpoint `GET /products`.
- ✅ **Manajemen Stok** dengan operasi `stock-in` dan `stock-out`.
- ✅ **Transaksi Database** yang aman untuk memastikan stok tidak minus.
- ✅ **Endpoint yang diamankan**: Hanya `ADMIN` yang bisa membuat, mengubah, atau menghapus data.

## Teknologi yang Digunakan

- **Backend**: Node.js, Express.js
- **Bahasa**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Otentikasi**: JSON Web Tokens (jsonwebtoken), BcryptJS
- **Komunikasi API**: Axios

## Prasyarat

Sebelum memulai, pastikan Anda sudah menginstal:
- [Node.js](https://nodejs.org/) (v18 atau lebih baru)
- [PostgreSQL](https://www.postgresql.org/download/) (Database Server)
- Git

## Instalasi & Setup Lokal

1.  **Clone repositori ini:**
    ```bash
    git clone https://github.com/hadi-rch/inventory-management-control.git
    cd proyek-inventory
    ```

2.  **Setup Database:**
    Buka pgAdmin atau `psql` dan buat **dua database** baru:
    - `inventory_db`
    - `user_db`

3.  **Konfigurasi Environment Variables:**
    Ada dua file `.env` yang perlu Anda buat.

    * **Untuk Inventory Service**:
        Buat file `.env` di dalam `services/inventory-service/` dengan menyalin `.env.example` (jika ada) atau isi dengan:
        ```env
        DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/inventory_db?schema=public"
        PORT=3001
        ```

    * **Untuk User Service**:
        Buat file `.env` di dalam `services/user-service/` dan isi dengan:
        ```env
        DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/user_db?schema=public"
        PORT=3002
        JWT_SECRET="GANTI_DENGAN_KUNCI_RAHASIA_SUPER_PANJANG_ANDA"
        JWT_EXPIRES_IN="7d"
        ```
    > Ganti `USERNAME` dan `PASSWORD` sesuai dengan konfigurasi PostgreSQL Anda.

4.  **Instalasi Dependensi & Migrasi Database:**
    Anda perlu melakukan ini untuk **setiap service**. Buka dua terminal.

    * **Di Terminal 1 (untuk Inventory Service):**
        ```bash
        cd services/inventory-service
        npm install
        npx prisma migrate dev
        ```

    * **Di Terminal 2 (untuk User Service):**
        ```bash
        cd services/user-service
        npm install
        npx prisma migrate dev
        ```

## Menjalankan Aplikasi

Anda perlu **dua terminal** untuk menjalankan kedua service secara bersamaan.

* **Terminal 1 (Jalankan Inventory Service):**
    ```bash
    # Pastikan Anda berada di services/inventory-service
    npm run dev
    # Server akan berjalan di http://localhost:3001
    ```

* **Terminal 2 (Jalankan User Service):**
    ```bash
    # Pastikan Anda berada di services/user-service
    npm run dev
    # Server akan berjalan di http://localhost:3002
    ```

## Dokumentasi API Endpoints

Dokumentasi lengkap untuk semua endpoint, termasuk contoh request body, bisa diakses dan diuji langsung melalui koleksi Postman publik:

[![Run in Postman](https://run.pstmn.io/button.svg)](https://documenter.getpostman.com/view/17702232/2sB3HkpLP9)


Berikut adalah daftar endpoint utama yang tersedia.

### User Service (Port 3002)

| Method | Endpoint | Deskripsi | Membutuhkan Token? |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/users/register` | Mendaftarkan pengguna baru. | Tidak |
| `POST` | `/api/users/login` | Login dan mendapatkan token JWT. | Tidak |
| `GET` | `/api/users/me` | Mendapatkan profil pengguna yang sedang login. | Ya (User/Admin) |
| `GET` | `/api/users` | Mendapatkan daftar semua pengguna. | Ya (Admin) |

### Inventory Service (Port 3001)

| Method | Endpoint | Deskripsi | Membutuhkan Token? |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Mendapatkan daftar produk (mendukung pagination, search, filter). | Tidak |
| `GET` | `/api/products/:id` | Mendapatkan detail satu produk. | Tidak |
| `POST`| `/api/products` | Membuat produk baru. | Ya (Admin) |
| `PUT` | `/api/products/:id` | Mengupdate produk. | Ya (Admin) |
| `DELETE`| `/api/products/:id` | Menghapus produk. | Ya (Admin) |
| `POST`| `/api/products/:id/stock-in` | Menambah stok produk. | Ya (Admin) |
| `POST`| `/api/products/:id/stock-out`| Mengurangi stok produk. | Ya (Admin) |

*(Endpoint untuk Category dan Brand mengikuti pola yang sama)*
