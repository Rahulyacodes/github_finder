import { useTheme } from '../context/ThemeContext';

export default function RepoList({ repos }) {
  const { isDark } = useTheme();

  return (
    <div className=" mt-4 flex flex-col gap-3">
      <h3
        className={`text-sm uppercase tracking-wider mb-1
               ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}
      >
        Recent Repositories
      </h3>

      {repos.map(repo => (
        <a
          key={repo.id}
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          className={`border rounded-xl p-4 hover:border-orange-500 transition-colors group
           ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}
        >
          {/* repo name + star count */}
          <div className="flex items-center justify-between gap-4">
            <span className="text-orange-500 font-medium text-sm group-hover:underline truncate">
              {repo.name}
            </span>
            <span className="text-zinc-500 text-xs shrink-0">
              ⭐ {repo.stargazers_count}
            </span>
          </div>

          {/* description */}
          {repo.description && (
            <p className="text-zinc-400 text-xs mt-2 leading-relaxed line-clamp-2">
              {repo.description}
            </p>
          )}

          {/* language */}
          {repo.language && (
            <span
              className={`inline-block mt-3 text-xs px-2 py-1 rounded-md
                 ${isDark ? 'text-zinc-500 bg-zinc-800' : 'text-zinc-500 bg-zinc-100'}`}
            >
              {repo.language}
            </span>
          )}
        </a>
      ))}
    </div>
  );
}
