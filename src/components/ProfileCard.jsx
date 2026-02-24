import { useTheme } from '../context/ThemeContext';

function ProfileCard({ user }) {
  const { isDark } = useTheme();

  return (
    <div
      className={`mt-8 border rounded-2xl p-6 w-full transition-colors
                ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}
    >
      {/* TOP SECTION: avatar + name + handle + bio */}
      <div className="flex items-start gap-5">
        {/* Avatar */}
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-20 h-20 rounded-full border-2 border-zinc-700 shrink-0"
        />

        {/* Right side: name + handle + bio */}
        <div className="flex flex-col gap-1 min-w-0 flex-1">
          <h2
            className={`font-bold text-xl leading-tight ${isDark ? 'text-white' : 'text-zinc-900'}`}
          >
            {user.name || user.login}
          </h2>

          <a
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
            className="text-orange-500 text-sm hover:underline w-fit"
          >
            @{user.login}
          </a>

          {user.bio && (
            <p
              className={`text-sm mt-2 leading-relaxed
              ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}
            >
              {user.bio}
            </p>
          )}
        </div>
      </div>

      {/* STATS ROW */}
      <div className="grid grid-cols-3 gap-3 mt-6">
        {[
          { label: 'Repos', value: user.public_repos },
          { label: 'Followers', value: user.followers },
          { label: 'Following', value: user.following },
        ].map(stat => (
          <div
            key={stat.label}
            className={`rounded-xl p-4 flex flex-col items-center gap-1
                 ${isDark ? 'bg-zinc-800' : 'bg-zinc-100'}`}
          >
            <span className="text-orange-500 font-bold text-xl">
              {stat.value}
            </span>
            <span
              className={`text-xs uppercase tracking-wider
                       ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* BOTTOM ROW: location + blog link */}
      {(user.location || user.blog) && (
        <div className="flex items-center gap-4 mt-5 flex-wrap">
          {user.location && (
            <span
              className={`text-sm ${isDark ? 'text-zinc-500' : 'text-zinc-600'}`}
            >
              📍 {user.location}
            </span>
          )}

          {user.blog && (
            <a
              href={
                user.blog.startsWith('http')
                  ? user.blog
                  : `https://${user.blog}`
              }
              target="_blank"
              rel="noreferrer"
              className="text-orange-500 text-sm hover:underline flex items-center gap-1"
            >
              🔗 {user.blog}
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default ProfileCard;
