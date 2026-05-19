import UserList from './components/UserList'

export default function App() {
  return (
    <div className="app">
      <header className="hero">
        <div>
          <span className="badge">ReactJS - Integrasi API</span>
          <h1>Daftar Pengguna JSONPlaceholder</h1>
          <p>
            Aplikasi ini mengambil data user dari API publik menggunakan method GET,
            lalu menampilkannya dalam bentuk tabel.
          </p>
        </div>
      </header>

      <main className="container">
        <UserList />
      </main>
    </div>
  )
}
