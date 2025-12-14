import React from 'react';
import Square from './Square';

const GameBoard = ({ onSquareClick, disabledSquares, gameState, keyPosition, foundKey }) => {
  const columns = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
  const rows = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-neutral-200">
      <div className="grid grid-cols-[auto_repeat(9,1fr)] gap-1">
        {/* Top Header Row (Column Labels) */}
        <div className="h-10 w-8"></div> {/* Corner spacer */}
        {columns.map(col => (
          <div key={col} className="h-10 w-10 sm:w-12 sm:h-12 flex items-center justify-center font-bold text-neutral-500">
            {col}
          </div>
        ))}

        {/* Grid Rows */}
        {rows.map(row => (
          <React.Fragment key={row}>
            {/* Row Label */}
            <div className="h-10 w-8 sm:h-12 flex items-center justify-center font-bold text-neutral-500">
              {row}
            </div>

            {/* Squares */}
            {columns.map(col => {
              const id = `${col}${row}`;
              const isDisabled = disabledSquares.includes(id);
              const isKey = id === keyPosition;
              const showKey = (gameState === 'WON' || gameState === 'LOST') && isKey;

              return (
                <Square 
                  key={id}
                  id={id}
                  isDisabled={isDisabled}
                  isFound={foundKey && isKey}
                  showKey={showKey}
                  isRevealed={showKey} // Reveal at end of game
                  onClick={() => onSquareClick(id)}
                  gameState={gameState}
                  showId={true}
                />
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default GameBoard;
