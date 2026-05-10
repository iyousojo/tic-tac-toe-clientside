import { useEffect, useState, useCallback } from 'react';
import socket from '../socket/socket';

const INITIAL_STATE = {
  board: Array(9).fill(''),
  turn: 'X',
  players: 0,
  gameOver: false,
};

export function useGame() {
  const [joined, setJoined] = useState(false);
  const [room, setRoom] = useState('room1');
  const [symbol, setSymbol] = useState('');
  const [gameState, setGameState] = useState(INITIAL_STATE);
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState('Enter room code and join');
  const [connected, setConnected] = useState(socket.connected);

  // New: Track who joined
  const [isXJoined, setIsXJoined] = useState(false);
  const [isOJoined, setIsOJoined] = useState(false);

  useEffect(() => {
    const onConnect = () => setConnected(true);
    const onDisconnect = () => setConnected(false);

    const onSymbol = (sym) => {
      setSymbol(sym);
      if (sym === 'X') setIsXJoined(true);
      if (sym === 'O') setIsOJoined(true);
    };

    const onRoomUpdate = (state) => {
      setGameState(state);
      if (!state.gameOver) {
        setMessage(`Turn: ${state.turn}`);
      }
    };

    const onGameOver = ({ winner, line }) => {
      setResult({ winner, line });
      setMessage(winner === 'Draw' ? "It's a Draw!" : `${winner} Wins! 🎉`);
    };

    const onNewRound = () => {
      setResult(null);
      setMessage(`Turn: X`);
    };

    const onPlayerLeft = ({ players }) => {
      setMessage(players < 2 ? 'Opponent left the room' : `Turn: ${gameState.turn}`);
    };

    const onMoveError = ({ reason }) => {
      setMessage(`⚠️ ${reason}`);
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('symbol', onSymbol);
    socket.on('roomUpdate', onRoomUpdate);
    socket.on('gameOver', onGameOver);
    socket.on('newRound', onNewRound);
    socket.on('playerLeft', onPlayerLeft);
    socket.on('moveError', onMoveError);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('symbol', onSymbol);
      socket.off('roomUpdate', onRoomUpdate);
      socket.off('gameOver', onGameOver);
      socket.off('newRound', onNewRound);
      socket.off('playerLeft', onPlayerLeft);
      socket.off('moveError', onMoveError);
    };
  }, [gameState.turn]);

  const joinAs = useCallback((playerSymbol) => {
    if (!room.trim()) return;
    
    socket.emit('joinRoom', { room: room.trim(), symbol: playerSymbol });
    setJoined(true);
    setMessage('Waiting for opponent…');
  }, [room]);

  const joinAsX = () => joinAs('X');
  const joinAsO = () => joinAs('O');

  const joinRoom = () => {
    // Default to auto-assign if not choosing X/O
    if (!room.trim()) return;
    socket.emit('joinRoom', { room: room.trim() });
    setJoined(true);
    setMessage('Waiting for opponent…');
  };

  const makeMove = useCallback((index) => {
    if (!joined || gameState.gameOver) return;
    if (gameState.turn !== symbol) return;
    if (gameState.board[index]) return;

    socket.emit('move', { room, index, symbol });
  }, [joined, room, symbol, gameState]);

  const isMyTurn = joined && gameState.turn === symbol && !gameState.gameOver;

  return {
    joined,
    room,
    symbol,
    gameState,
    result,
    message,
    connected,
    isMyTurn,
    isXJoined,
    isOJoined,
    setRoom,
    joinRoom,
    joinAsX,
    joinAsO,
    makeMove,
  };
}