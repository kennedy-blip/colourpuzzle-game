interface VictoryAnimationProps {
  show: boolean;
  movesUsed: number;
}

export default function VictoryAnimation({ show, movesUsed }: VictoryAnimationProps) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
      {/* Multiple animated rings */}
      <div className="absolute animate-ping w-64 h-64 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 opacity-70"></div>
      <div className="absolute animate-ping w-80 h-80 rounded-full bg-gradient-to-r from-yellow-400 to-green-500 opacity-50" style={{ animationDelay: '0.2s' }}></div>
      <div className="absolute animate-ping w-96 h-96 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-30" style={{ animationDelay: '0.4s' }}></div>
      
      {/* Main victory text */}
      <div className="relative z-10 text-center">
        <div className="animate-bounce text-6xl md:text-7xl font-bold bg-gradient-to-r from-yellow-300 via-green-400 to-cyan-400 bg-clip-text text-transparent mb-4">
          VICTORY!
        </div>
        <div className="text-2xl text-white/90 animate-pulse">
          Solved in {movesUsed} moves! 🎉
        </div>
        
        {/* Confetti effect */}
        <div className="absolute -top-20 -left-20 w-40 h-40 opacity-70">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: ['#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#f472b6'][i % 5],
                animationDelay: `${i * 0.1}s`,
                animationDuration: `${1 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Sparkles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.1}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}