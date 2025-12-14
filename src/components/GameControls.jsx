import React from 'react';

const GameControls = ({ movesLeft, gameState, onReset, onRestart, onToggleReveal, isKeyRevealed }) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-xl w-full lg:w-80 border border-neutral-200 flex flex-col gap-4 sm:gap-6">
      
      {/* Moves Counter */}
      <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100 text-center">
        <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest mb-1">Moves Left</h2>
        <div className={`text-5xl font-bold ${movesLeft <= 3 ? 'text-red-500' : 'text-neutral-800'}`}>
          {movesLeft}
        </div>
      </div>

      {/* Game Status */}
      <div className="text-center">
         <div className={`text-xl font-bold py-2 px-4 rounded-lg
           ${gameState === 'WON' ? 'bg-green-100 text-green-700' : 
             gameState === 'LOST' ? 'bg-red-100 text-red-700' : 
             'bg-neutral-100 text-neutral-600'}
         `}>
           {gameState === 'SETUP' && 'Hiding Key...'}
           {gameState === 'PLAYING' && 'Playing'}
           {gameState === 'WON' && 'You Won!'}
           {gameState === 'LOST' && 'Game Over'}
         </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 mt-auto">
        <button 
          onClick={onRestart}
          disabled={gameState === 'SETUP'}
          className="w-full bg-neutral-800 text-white hover:bg-neutral-700 disabled:opacity-50 disabled:cursor-not-allowed py-3 rounded-lg font-medium transition-all"
        >
          Restart Game (Keep Key)
        </button>
        
        <button 
          onClick={onReset}
          className="w-full bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50 py-3 rounded-lg font-medium transition-all"
        >
          New Game (Re-hide Key)
        </button>

        <button 
          onClick={onToggleReveal}
          disabled={gameState === 'SETUP'}
          className="w-full bg-white border border-neutral-200 text-neutral-600 hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed py-3 rounded-lg font-medium transition-all"
        >
          {isKeyRevealed ? 'Hide Key Position' : 'Coordinator: Peek Key Position'}
        </button>
      </div>

      {/* Legend / Instructions */}
      <div className="text-xs text-neutral-400 space-y-2 pt-4 border-t border-neutral-100">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-neutral-100 border border-neutral-800"></div>
          <span>Active Square</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-neutral-800 opacity-80 border border-neutral-900"></div>
          <span>Disabled Square</span>
        </div>
      </div>

    </div>
  );
};

export default GameControls;
