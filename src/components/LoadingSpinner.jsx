export default function LoadingSpinner() {
  return (
    <div className="loading-wrapper">
      <div>
        <div className="spinner"></div>
        <h3>Memuat data...</h3>
        <p>Data sedang diambil dari JSONPlaceholder API.</p>
      </div>
    </div>
  )
}
