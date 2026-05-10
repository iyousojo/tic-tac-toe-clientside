export default function ResultOverlay({ result, symbol }) {
  if (!result) return null;

  const { winner } = result;
  const isWinner = winner === symbol;
  const isDraw   = winner === 'Draw';

  return (
    <div className="overlay">
      <div className="overlay__card">
        <div className="overlay__emoji">
          {isDraw ? '🤝' : isWinner ? '🏆' : '😞'}
        </div>
        <h2 className="overlay__title">
          {isDraw ? "Draw!" : isWinner ? "You Win!" : `${winner} Wins!`}
        </h2>
        <p className="overlay__sub">New round starting…</p>
        <div className="overlay__bar" />
      </div>
    </div>
  );
}
