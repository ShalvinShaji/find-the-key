import React, { useState } from 'react';
import GameBoard from './components/GameBoard';
import GameControls from './components/GameControls';
import { Toaster, toast } from 'react-hot-toast';

function App() {
  const [keyPosition, setKeyPosition] = useState(null); // 'A1' to 'I9'
  const [movesLeft, setMovesLeft] = useState(8);
  const [disabledSquares, setDisabledSquares] = useState([]); // ['A1', 'C3']
  const [gameState, setGameState] = useState('SETUP'); // 'SETUP', 'PLAYING', 'WON', 'LOST'
  const [foundKey, setFoundKey] = useState(false);

  const resetGame = () => {
    setKeyPosition(null);
    setMovesLeft(8);
    setDisabledSquares([]);
    setGameState('SETUP');
    setFoundKey(false);
    toast.success('Game Reset: Coordinator, please hide the key.');
  };

  const restartGame = () => {
    if (gameState === 'SETUP') return;
    setMovesLeft(8);
    setDisabledSquares([]);
    setGameState('PLAYING');
    setFoundKey(false);
    toast.success('Game Restarted: Player, find the key!');
  };

  const handleSquareClick = (id) => {
    if (gameState === 'SETUP') {
      setKeyPosition(id);
      setGameState('PLAYING');
      toast.success(`Key hidden at ${id}. Player's turn!`);
      return;
    }

    if (gameState !== 'PLAYING') return;
    if (disabledSquares.includes(id)) return;

    if (id === keyPosition) {
      setFoundKey(true);
      setGameState('WON');
      toast.success('Key Found! You Win!', { icon: '🏆' });
    } else {
      // Wrong guess
      const newMoves = movesLeft - 1;
      setMovesLeft(newMoves);
      setDisabledSquares([...disabledSquares, id]);
      
      if (newMoves <= 0) {
        setGameState('LOST');
        toast.error(`Game Over! The key was at ${keyPosition}`);
      } else {
        toast('Square disabled!', { icon: '🔒' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col items-center justify-center p-4 font-sans text-neutral-900">
      <Toaster position="top-center" />
      
      <header className="mb-6 text-center">
        <h1 className="text-4xl font-bold mb-2 tracking-tight text-neutral-800">Find the Key</h1>
        <p className="text-lg text-neutral-600">
          {gameState === 'SETUP' ? "Coordinator: Select a square to hide the key." : "Player: Find the key before moves run out!"}
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <GameBoard 
          onSquareClick={handleSquareClick}
          disabledSquares={disabledSquares}
          gameState={gameState}
          keyPosition={keyPosition}
          foundKey={foundKey}
        />
        
        <GameControls 
          movesLeft={movesLeft}
          gameState={gameState}
          onReset={resetGame}
          onRestart={restartGame}
        />
      </div>
    </div>
  );
}

export default App;
