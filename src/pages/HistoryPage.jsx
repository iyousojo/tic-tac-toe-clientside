import { useHistory } from '../hooks/useHistory';

export default function HistoryPage({ onBack }) {
  const { games, stats, pagination, page, setPage, loading, error } = useHistory();

  return (
    <div className="page">
      <header className="header">
        <h1 className="header__title">📋 Game History</h1>
        <button className="btn btn--ghost" onClick={onBack}>
          ← Back to Game
        </button>
      </header>

      <main className="history-container">
        {/* Statistics Cards */}
        <section className="stats-section">
          <h2 className="section-title">Statistics</h2>
          <div className="stats-grid">
            {stats.map((s) => (
              <div key={s._id} className={`stat-card stat-card--${s._id?.toLowerCase() || 'draw'}`}>
                <span className="stat-card__label">
                  {s._id === 'Draw' ? '🤝 Draws' : `${s._id} Wins`}
                </span>
                <span className="stat-card__count">{s.count}</span>
              </div>
            ))}
            
            {stats.length === 0 && !loading && (
              <p className="empty">No statistics available yet.</p>
            )}
          </div>
        </section>

        {/* Game History Table */}
        <section className="history-section">
          <h2 className="section-title">Recent Games</h2>

          {loading && <p className="loading">Loading game history...</p>}
          {error && <p className="error">Error: {error}</p>}

          {!loading && !error && (
            <div className="table-container">
              <table className="history-table">
                <thead>
                  <tr>
                    <th>Room</th>
                    <th>Winner</th>
                    <th>Moves</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {games.map((g) => (
                    <tr key={g._id}>
                      <td className="mono">#{g.room}</td>
                      <td>
                        <span className={`badge badge--${g.winner?.toLowerCase() || 'draw'}`}>
                          {g.winner === 'Draw' ? '🤝 Draw' : `${g.winner} Wins`}
                        </span>
                      </td>
                      <td>{g.moves}</td>
                      <td>{new Date(g.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}

                  {games.length === 0 && (
                    <tr>
                      <td colSpan={4} className="empty">
                        No games recorded yet. Play some matches!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Pagination */}
        {pagination && pagination.pages > 1 && (
          <div className="pagination">
            <button
              className="btn btn--ghost"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              ← Previous
            </button>
            
            <span className="pagination__info">
              Page {page} of {pagination.pages}
            </span>

            <button
              className="btn btn--ghost"
              disabled={page === pagination.pages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next →
            </button>
          </div>
        )}
      </main>
    </div>
  );
}