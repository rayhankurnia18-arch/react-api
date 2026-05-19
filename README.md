# React API App - JSONPlaceholder Users

Project React untuk Praktikum 1: Mengambil Data dari API Publik (GET).

## Tujuan

Mahasiswa mampu mengambil data dari API publik dan menampilkannya di tabel.

## API yang Digunakan

JSONPlaceholder - API dummy gratis untuk latihan.

- Endpoint: `https://jsonplaceholder.typicode.com/users`
- Method: `GET`
- Response: Array of users (`id`, `name`, `email`, `phone`, `website`)

## Struktur Proyek

```text
react-api-app-jsonplaceholder/
├── src/
│   ├── components/
│   │   ├── UserList.jsx
│   │   ├── UserTable.jsx
│   │   └── LoadingSpinner.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```

## Fitur

- Mengambil data user dari JSONPlaceholder API.
- Menampilkan data dalam bentuk tabel.
- Loading state.
- Error handling.
- Search data user.
- Refresh data.
- Responsive.

## Cara Menjalankan

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deployment Vercel

- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`
