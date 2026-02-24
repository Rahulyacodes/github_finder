import { useTheme } from '../context/ThemeContext';

function SearchHistory({ history, onSelect, onClear }) {
  const { isDark } = useTheme();

  if (!Array.isArray(history) || history.length === 0) return null;

  return (
    <div className="mt-4 w-full">
      {/* header row */}
      <div className="flex items-center justify-between mb-2">
        <span
          className={`text-xs uppercase tracking-wider
                 ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}
        >
          Recent searches
        </span>
        <button
          onClick={onClear}
          className="text-zinc-600 hover:text-red-400 text-xs transition-colors"
        >
          Clear
        </button>
      </div>

      {/* history pills */}
      <div className="flex gap-2 flex-wrap">
        {history.map(item => (
          <button
            key={item}
            onClick={() => onSelect(item)}
            className={`border text-xs px-3 py-1.5 rounded-full transition-colors
           hover:border-orange-500 hover:text-orange-500
           ${
             isDark
               ? 'bg-zinc-900 border-zinc-800 text-zinc-400'
               : 'bg-white border-zinc-300 text-zinc-600'
           }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchHistory;
