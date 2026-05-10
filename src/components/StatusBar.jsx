export default function StatusBar({ message, symbol, players, isMyTurn, connected }) {
  return (
    <div className="status-bar">
      <div className="status-bar__conn">
        <span className={`dot ${connected ? 'dot--green' : 'dot--red'}`} />
        {connected ? 'Connected' : 'Reconnecting…'}
      </div>
      <div className="status-bar__msg">{message}</div>
      <div className="status-bar__meta">
        {symbol && (
          <span className={`badge badge--${symbol.toLowerCase()}`}>
            You: {symbol}
          </span>
        )}
        <span className="badge badge--players">
          👥 {players}/2
        </span>
        {isMyTurn && <span className="badge badge--turn">Your Turn</span>}
      </div>
    </div>
  );
}
