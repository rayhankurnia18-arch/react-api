export default function UserTable({ users }) {
  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Email</th>
            <th>Telepon</th>
            <th>Website</th>
            <th>Perusahaan</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>
                <a className="link" href={`mailto:${user.email}`}>
                  {user.email}
                </a>
              </td>
              <td>{user.phone}</td>
              <td>
                <a className="link" href={`https://${user.website}`} target="_blank" rel="noreferrer">
                  {user.website}
                </a>
              </td>
              <td>{user.company?.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
