import { useState, useEffect } from 'react';
import { cn } from './utils/cn';
import { floodFill, checkWinCondition, generateRandomBoard } from './utils/gameLogic';
import Instructions from './components/Instructions';
import VictoryAnimation from './components/VictoryAnimation';
import ColorButton from './components/ColorButton';

export type Color = 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'orange';
export type BoardSize = 'small' | 'medium' | 'large';

const COLORS: Color[] = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
const BOARD_SIZES: { [key in BoardSize]: { rows: number; cols: number; moves: number } } = {
  small: { rows: 6, cols: 6, moves: 10 },
  medium: { rows: 8, cols: 8, moves: 15 },
  large: { rows: 10, cols: 10, moves: 20 }
};

function App() {
  const [boardSize, setBoardSize] = useState<BoardSize>('medium');
  const [board, setBoard] = useState<Color[][]>([]);
  const [currentColor, setCurrentColor] = useState<Color>('red');
  const [movesLeft, setMovesLeft] = useState<number>(BOARD_SIZES.medium.moves);
  const [movesUsed, setMovesUsed] = useState<number>(0);
  const [gameWon, setGameWon] = useState<boolean>(false);
  const [gameStarted, setGameStarted] = useState<boolean>(false);
  const [showVictoryAnimation, setShowVictoryAnimation] = useState<boolean>(false);

  // Initialize the game board
  const initializeBoard = () => {
    const { rows, cols } = BOARD_SIZES[boardSize];
    const newBoard = generateRandomBoard(rows, cols, COLORS);
    
    setBoard(newBoard);
    setCurrentColor(newBoard[0][0]);
    setMovesLeft(BOARD_SIZES[boardSize].moves);
    setMovesUsed(0);
    setGameWon(false);
    setGameStarted(true);
    setShowVictoryAnimation(false);
  };

  // Handle color selection
  const handleColorClick = (color: Color) => {
    if (gameWon || movesLeft <= 0 || color === currentColor) return;
    
    const { rows, cols } = BOARD_SIZES[boardSize];
    const newBoard = floodFill(board, currentColor, color, rows, cols);
    const newMovesLeft = movesLeft - 1;
    const newMovesUsed = movesUsed + 1;
    
    setBoard(newBoard);
    setCurrentColor(color);
    setMovesLeft(newMovesLeft);
    setMovesUsed(newMovesUsed);
    
    if (checkWinCondition(newBoard)) {
      setGameWon(true);
      setShowVictoryAnimation(true);
      setTimeout(() => setShowVictoryAnimation(false), 3000);
    }
  };

  // Initialize game on first render
  useEffect(() => {
    initializeBoard();
  }, [boardSize]);

  const { rows, cols } = BOARD_SIZES[boardSize];
  const progressPercentage = ((BOARD_SIZES[boardSize].moves - movesLeft) / BOARD_SIZES[boardSize].moves) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Color Flood Puzzle
          </h1>
          <p className="text-slate-300 mb-6">
            Spread the color from the top-left corner to fill the entire board!
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Game Controls */}
          <div className="lg:col-span-1 space-y-6">
            <Instructions />
            {/* Game Stats */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
              <h2 className="text-2xl font-bold mb-4 text-cyan-300">Game Stats</h2>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">Moves Left</span>
                    <span className={cn(
                      "font-bold",
                      movesLeft <= 3 ? "text-red-400" : "text-green-400"
                    )}>
                      {movesLeft}
                    </span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full transition-all duration-500",
                        movesLeft <= 3 ? "bg-gradient-to-r from-red-500 to-orange-500" :
                        movesLeft <= BOARD_SIZES[boardSize].moves / 2 ? "bg-gradient-to-r from-yellow-500 to-orange-500" :
                        "bg-gradient-to-r from-green-500 to-cyan-500"
                      )}
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-900/50 p-4 rounded-xl">
                    <div className="text-slate-400 text-sm">Moves Used</div>
                    <div className="text-2xl font-bold text-white">{movesUsed}</div>
                  </div>
                  <div className="bg-slate-900/50 p-4 rounded-xl">
                    <div className="text-slate-400 text-sm">Board Size</div>
                    <div className="text-2xl font-bold text-white">{rows}×{cols}</div>
                  </div>
                </div>

                {gameWon && (
                  <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 border border-green-700/50 p-4 rounded-xl">
                    <div className="text-green-400 font-bold text-lg">🎉 Puzzle Solved!</div>
                    <div className="text-green-300 text-sm mt-1">
                      You won in {movesUsed} moves!
                    </div>
                  </div>
                )}

                {movesLeft === 0 && !gameWon && (
                  <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 border border-red-700/50 p-4 rounded-xl">
                    <div className="text-red-400 font-bold text-lg">💥 Out of Moves!</div>
                    <div className="text-red-300 text-sm mt-1">
                      Try again with a different strategy
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Board Size Selection */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
              <h2 className="text-2xl font-bold mb-4 text-purple-300">Board Size</h2>
              <div className="grid grid-cols-3 gap-3">
                {Object.entries(BOARD_SIZES).map(([size, config]) => (
                  <button
                    key={size}
                    onClick={() => setBoardSize(size as BoardSize)}
                    className={cn(
                      "p-4 rounded-xl transition-all duration-300",
                      boardSize === size
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg shadow-purple-500/30"
                        : "bg-slate-900/70 hover:bg-slate-700/70"
                    )}
                  >
                    <div className="font-bold capitalize">{size}</div>
                    <div className="text-sm text-slate-300 mt-1">
                      {config.rows}×{config.cols}
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      {config.moves} moves
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Game Controls */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
              <h2 className="text-2xl font-bold mb-4 text-yellow-300">Controls</h2>
              <div className="space-y-4">
                <button
                  onClick={initializeBoard}
                  className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-cyan-500/30"
                >
                  {gameStarted ? 'Restart Game' : 'Start Game'}
                </button>
                
                <div className="text-slate-400 text-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
                    <span>Click colors to flood from top-left corner</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full"></div>
                    <span>Fill entire board before moves run out</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Panel - Game Board */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 h-full">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Game Board</h2>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 animate-pulse"></div>
                  <span className="text-slate-300">Current Color: </span>
                  <span className={cn(
                    "font-bold capitalize px-3 py-1 rounded-full",
                    currentColor === 'red' && "bg-red-900/50 text-red-300 border border-red-700/50",
                    currentColor === 'blue' && "bg-blue-900/50 text-blue-300 border border-blue-700/50",
                    currentColor === 'green' && "bg-green-900/50 text-green-300 border border-green-700/50",
                    currentColor === 'yellow' && "bg-yellow-900/50 text-yellow-300 border border-yellow-700/50",
                    currentColor === 'purple' && "bg-purple-900/50 text-purple-300 border border-purple-700/50",
                    currentColor === 'orange' && "bg-orange-900/50 text-orange-300 border border-orange-700/50"
                  )}>
                    {currentColor}
                  </span>
                </div>
              </div>

              {/* Victory Animation */}
              <VictoryAnimation show={showVictoryAnimation} movesUsed={movesUsed} />

              {/* Game Board Grid */}
              <div className="relative">
                <div 
                  className="grid gap-1 md:gap-2 mx-auto"
                  style={{
                    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                    maxWidth: 'fit-content'
                  }}
                >
                  {board.map((row, rowIndex) => (
                    row.map((color, colIndex) => (
                      <div
                        key={`${rowIndex}-${colIndex}`}
                        className={cn(
                          "aspect-square rounded-lg md:rounded-xl transition-all duration-300 transform hover:scale-105 hover:z-10 hover:shadow-2xl",
                          rowIndex === 0 && colIndex === 0 && "ring-4 ring-white ring-offset-2 ring-offset-slate-800",
                          color === 'red' && "bg-gradient-to-br from-red-500 to-red-700",
                          color === 'blue' && "bg-gradient-to-br from-blue-500 to-blue-700",
                          color === 'green' && "bg-gradient-to-br from-green-500 to-green-700",
                          color === 'yellow' && "bg-gradient-to-br from-yellow-500 to-yellow-600",
                          color === 'purple' && "bg-gradient-to-br from-purple-500 to-purple-700",
                          color === 'orange' && "bg-gradient-to-br from-orange-500 to-orange-600"
                        )}
                        style={{
                          width: boardSize === 'small' ? '3rem' : boardSize === 'medium' ? '2.5rem' : '2rem',
                          height: boardSize === 'small' ? '3rem' : boardSize === 'medium' ? '2.5rem' : '2rem',
                          boxShadow: rowIndex === 0 && colIndex === 0 ? '0 0 20px rgba(255,255,255,0.5)' : 'none'
                        }}
                      >
                        {rowIndex === 0 && colIndex === 0 && (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                          </div>
                        )}
                      </div>
                    ))
                  ))}
                </div>
              </div>

              {/* Color Palette */}
              <div className="mt-8">
                <h3 className="text-xl font-bold mb-4 text-slate-300">Select Color</h3>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                  {COLORS.map((color) => (
                    <ColorButton
                      key={color}
                      color={color}
                      isActive={color === currentColor}
                      disabled={gameWon || movesLeft <= 0 || color === currentColor}
                      onClick={handleColorClick}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-slate-500 text-sm">
          <p>Color Flood Puzzle • Click colors to spread from the top-left corner • Complete before moves run out!</p>
        </footer>
      </div>
    </div>
  );
}

export default App;