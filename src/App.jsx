import { useState } from 'react';
import GamePage from './pages/GamePage';
import HistoryPage from './pages/HistoryPage';
import './styles.css';

export default function App() {
  const [page, setPage] = useState('game');

  return page === 'game'
    ? <GamePage    onViewHistory={() => setPage('history')} />
    : <HistoryPage onBack={() => setPage('game')} />;
}
