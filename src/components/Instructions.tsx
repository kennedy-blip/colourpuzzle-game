import { cn } from '../utils/cn';

interface InstructionsProps {
  className?: string;
}

export default function Instructions({ className }: InstructionsProps) {
  return (
    <div className={cn("bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700", className)}>
      <h2 className="text-2xl font-bold mb-4 text-emerald-300">How to Play</h2>
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">
            1
          </div>
          <div>
            <h3 className="font-bold text-white">Start at the Corner</h3>
            <p className="text-slate-300 text-sm">
              The game begins with the top-left corner cell. This is your starting point.
            </p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center text-white font-bold">
            2
          </div>
          <div>
            <h3 className="font-bold text-white">Choose Colors</h3>
            <p className="text-slate-300 text-sm">
              Click on any color button to change the flooded area to that color.
            </p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-yellow-500 to-orange-600 flex items-center justify-center text-white font-bold">
            3
          </div>
          <div>
            <h3 className="font-bold text-white">Spread the Color</h3>
            <p className="text-slate-300 text-sm">
              The new color spreads to all adjacent cells of the same original color.
            </p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold">
            4
          </div>
          <div>
            <h3 className="font-bold text-white">Complete the Board</h3>
            <p className="text-slate-300 text-sm">
              Fill the entire board with one color before running out of moves to win!
            </p>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-gradient-to-r from-slate-900/50 to-slate-800/50 rounded-xl border border-slate-600">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-slate-300">Tip: Plan your moves carefully!</span>
          </div>
          <p className="text-slate-400 text-xs mt-2">
            Each move changes the entire flooded area. Think ahead to minimize moves needed.
          </p>
        </div>
      </div>
    </div>
  );
}