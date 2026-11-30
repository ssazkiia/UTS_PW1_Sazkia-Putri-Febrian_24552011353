# HYBE ENTERTAINMENT

Project 1 (Website) dan Project 2 (CRUD API) dalam satu repository.

## Project 1 - Website (`/frontend`)
Dibuat dengan HTML, Bootstrap 5, dan JavaScript.
Halaman: Utama, Detail Informasi, Login, Registrasi, Menu Utama.

Cara menjalankan: buka `frontend/index.html` di browser (atau pakai Live Server).

### Screenshot
| Halaman | Screenshot |
|---|---|
| Halaman Utama | ![home](screenshots/png/home.png) |
| Detail Informasi | ![detail](screenshots/png/detail.png) |
| Login | ![login](screenshots/png/login.png) |
| Registrasi | ![register](screenshots/png/register.png) |
| Menu Utama | ![menu](screenshots/png/menu.png) |

## Project 2 - CRUD API (`/backend`)
Node.js + Express, data dummy di memori.

```bash
cd backend
npm install
npm start
```

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | /api/artists | Ambil semua data |
| GET | /api/artists/:id | Ambil satu data |
| POST | /api/artists | Tambah data |
| PUT | /api/artists/:id | Ubah data |
| DELETE | /api/artists/:id | Hapus data |

### Hasil Uji (Postman)
| Pengujian | Screenshot |
|---|---|
| GET all | ![get](screenshots/png/api-get.png) |
| GET by id | ![getid](screenshots/png/api-getid.png) |
| POST | ![post](screenshots/png/api-post.png) |
| PUT | ![put](screenshots/png/api-put.png) |
| DELETE | ![delete](screenshots/png/api-delete.png) |
