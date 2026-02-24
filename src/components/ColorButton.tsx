import { cn } from '../utils/cn';
import { Color } from '../App';

interface ColorButtonProps {
  color: Color;
  isActive: boolean;
  disabled: boolean;
  onClick: (color: Color) => void;
}

const colorStyles: Record<Color, string> = {
  red: 'bg-gradient-to-br from-red-500 to-red-700 hover:shadow-lg hover:shadow-red-500/50',
  blue: 'bg-gradient-to-br from-blue-500 to-blue-700 hover:shadow-lg hover:shadow-blue-500/50',
  green: 'bg-gradient-to-br from-green-500 to-green-700 hover:shadow-lg hover:shadow-green-500/50',
  yellow: 'bg-gradient-to-br from-yellow-500 to-yellow-600 hover:shadow-lg hover:shadow-yellow-500/50',
  purple: 'bg-gradient-to-br from-purple-500 to-purple-700 hover:shadow-lg hover:shadow-purple-500/50',
  orange: 'bg-gradient-to-br from-orange-500 to-orange-600 hover:shadow-lg hover:shadow-orange-500/50',
};

const activeRingStyles: Record<Color, string> = {
  red: 'ring-red-300',
  blue: 'ring-blue-300',
  green: 'ring-green-300',
  yellow: 'ring-yellow-300',
  purple: 'ring-purple-300',
  orange: 'ring-orange-300',
};

export default function ColorButton({ color, isActive, disabled, onClick }: ColorButtonProps) {
  return (
    <button
      onClick={() => onClick(color)}
      disabled={disabled}
      className={cn(
        "p-4 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
        colorStyles[color],
        isActive && `ring-4 ${activeRingStyles[color]} ring-offset-2 ring-offset-slate-800`
      )}
    >
      <div className="font-bold capitalize text-white">{color}</div>
      <div className="text-xs text-white/80 mt-1">
        {isActive ? 'Active' : 'Click to flood'}
      </div>
    </button>
  );
}