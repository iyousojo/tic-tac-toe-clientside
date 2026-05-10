import { useGame } from '../hooks/useGame';
import Board from '../components/Board';
import StatusBar from '../components/StatusBar';
import ResultOverlay from '../components/ResultOverlay';

export default function GamePage({ onViewHistory }) {
  const {
    joined, room, symbol, gameState, result, message, connected, isMyTurn,
    setRoom, joinRoom, makeMove,
    // New props from updated hook
    isXJoined, isOJoined, joinAsX, joinAsO
  } = useGame();

  return (
    <div className="page">
      <header className="header">
        <h1 className="header__title">
          <span className="header__x">X</span>
          <span className="header__sep"> · </span>
          <span className="header__o">O</span>
        </h1>
        <p className="header__subtitle">Multiplayer Tic-Tac-Toe</p>
      </header>

      <main className="game-container">
        {!joined ? (
          <div className="join-container">
            <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              Join Room
            </h2>

            <div className="join-box">
              <label className="join-box__label" htmlFor="room-input">
                Room Code
              </label>
              <div className="join-box__row">
                <input
                  id="room-input"
                  className="join-box__input"
                  value={room}
                  onChange={(e) => setRoom(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && joinRoom()}
                  placeholder="e.g. room42"
                  maxLength={20}
                />
              </div>
            </div>

            <div className="players-join">
              <button className="btn btn--x" onClick={joinAsX}>
                Join as <strong>X</strong>
              </button>
              <button className="btn btn--o" onClick={joinAsO}>
                Join as <strong>O</strong>
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="room-tag">Room: #{room}</div>

            <StatusBar
              message={message}
              symbol={symbol}
              players={gameState.players}
              isMyTurn={isMyTurn}
              connected={connected}
            />

            <Board
              board={gameState.board}
              winLine={result?.line}
              onCellClick={makeMove}
              isMyTurn={isMyTurn}
            />

            <ResultOverlay result={result} symbol={symbol} />
          </>
        )}
      </main>

      <footer className="footer">
        <button className="btn btn--ghost" onClick={onViewHistory}>
          📋 Game History
        </button>
      </footer>
    </div>
  );
}