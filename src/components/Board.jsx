export default function Board({ board, winLine, onCellClick, isMyTurn }) {
  return (
    <div className="board">
      {board.map((cell, i) => {
        const isWinCell = winLine && winLine.includes(i);
        return (
          <button
            key={i}
            className={`cell ${cell ? `cell--${cell.toLowerCase()}` : ''} ${isWinCell ? 'cell--win' : ''}`}
            onClick={() => onCellClick(i)}
            disabled={!!cell || !isMyTurn}
            aria-label={cell || `Cell ${i + 1}`}
          >
            {cell && (
              <span className="cell-symbol">{cell}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
