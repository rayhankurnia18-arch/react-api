import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import LoadingSpinner from './LoadingSpinner'
import UserTable from './UserTable'

const API_URL = 'https://jsonplaceholder.typicode.com/users'

export default function UserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchUsers()
  }, [])

  async function fetchUsers() {
    setLoading(true)
    setError(null)

    try {
      const response = await axios.get(API_URL)
      setUsers(response.data)
    } catch (err) {
      setError('Gagal mengambil data. Periksa koneksi internet atau coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const keyword = searchTerm.toLowerCase()

      return (
        user.name.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword) ||
        user.phone.toLowerCase().includes(keyword) ||
        user.website.toLowerCase().includes(keyword)
      )
    })
  }, [users, searchTerm])

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Data User</h2>
          <p>Endpoint: {API_URL} | Method: GET</p>
        </div>

        <button className="btn btn-success" onClick={fetchUsers}>
          Refresh Data
        </button>
      </div>

      <div className="controls">
        <input
          className="search-input"
          type="text"
          placeholder="Cari nama, email, telepon, atau website..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <button className="btn btn-primary" onClick={() => setSearchTerm('')}>
          Reset Search
        </button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <div className="error-wrapper">
          <div className="error-box">
            <h3>Terjadi Kesalahan</h3>
            <p>{error}</p>
            <button className="btn btn-primary" onClick={fetchUsers}>
              Coba Lagi
            </button>
          </div>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="empty-wrapper">
          <div>
            <h3>Data tidak ditemukan</h3>
            <p>Coba gunakan kata kunci lain.</p>
          </div>
        </div>
      ) : (
        <>
          <div className="info-bar">
            Menampilkan {filteredUsers.length} dari {users.length} pengguna
          </div>

          <UserTable users={filteredUsers} />
        </>
      )}
    </section>
  )
}
