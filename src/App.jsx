import React, { useState } from 'react';
import GameBoard from './components/GameBoard';
import GameControls from './components/GameControls';
import { Toaster, toast } from 'react-hot-toast';

import useGameSounds from './hooks/useGameSounds';

function App() {
  const [keyPosition, setKeyPosition] = useState(null); // 'A1' to 'I9'
  const [movesLeft, setMovesLeft] = useState(8);
  const [disabledSquares, setDisabledSquares] = useState([]); // ['A1', 'C3']
  const [gameState, setGameState] = useState('SETUP'); // 'SETUP', 'PLAYING', 'WON', 'LOST'
  const [foundKey, setFoundKey] = useState(false);
  const [isKeyRevealed, setIsKeyRevealed] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  const { playClick, playError, playWin, playLose } = useGameSounds();

  const playSound = (soundFn) => {
    if (!isMuted) soundFn();
  };

  const resetGame = () => {
    setKeyPosition(null);
    setMovesLeft(8);
    setDisabledSquares([]);
    setGameState('SETUP');
    setFoundKey(false);
    setIsKeyRevealed(false);
    toast.success('Game Reset: Coordinator, please hide the key.');
  };

  const restartGame = () => {
    if (gameState === 'SETUP') return;
    setMovesLeft(8);
    setDisabledSquares([]);
    setGameState('PLAYING');
    setFoundKey(false);
    setIsKeyRevealed(false);
    toast.success('Game Restarted: Player, find the key!');
  };

  const toggleRevealKey = () => setIsKeyRevealed(!isKeyRevealed);
  const toggleMute = () => setIsMuted(!isMuted);

  const handleSquareClick = (id) => {
    if (gameState === 'SETUP') {
      setKeyPosition(id);
      setGameState('PLAYING');
      playSound(playClick);
      toast.success(`Key hidden at ${id}. Player's turn!`);
      return;
    }

    if (gameState !== 'PLAYING') return;
    if (disabledSquares.includes(id)) {
      playSound(playError);
      return;
    }

    if (id === keyPosition) {
      setFoundKey(true);
      setGameState('WON');
      playSound(playWin);
      toast.success('Key Found! You Win!', { icon: '🏆' });
    } else {
      // Wrong guess
      const newMoves = movesLeft - 1;
      setMovesLeft(newMoves);
      setDisabledSquares([...disabledSquares, id]);
      
      if (newMoves <= 0) {
        setGameState('LOST');
        playSound(playLose);
        toast.error(`Game Over! The key was at ${keyPosition}`);
      } else {
        playSound(playClick); // Or a specific "miss" sound
        // toast('Square disabled!', { icon: '🔒' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100 flex flex-col items-center justify-center p-2 sm:p-4 font-sans text-neutral-900 relative">
      <Toaster position="top-center" />
      
      {/* Mute Button */}
      <button 
        onClick={toggleMute}
        className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md text-xl hover:bg-neutral-50 transition-transform hover:scale-105 active:scale-95 border border-neutral-200 z-10"
        title={isMuted ? "Unmute Sound" : "Mute Sound"}
      >
        {isMuted ? '🔇' : '🔊'}
      </button>
      
      <header className="mb-4 sm:mb-6 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2 tracking-tight text-neutral-800">Find the Key</h1>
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
          isKeyRevealed={isKeyRevealed}
        />
        
        <GameControls 
          movesLeft={movesLeft}
          gameState={gameState}
          onReset={resetGame}
          onRestart={restartGame}
          onToggleReveal={toggleRevealKey}
          isKeyRevealed={isKeyRevealed}
        />
      </div>
    </div>
  );
}

export default App;
