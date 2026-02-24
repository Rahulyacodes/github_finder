import { useState } from 'react';
import ProfileCard from './components/ProfileCard';
import RepoList from './components/RepoList';
import Skeleton from './components/Skeleton';
import useGithub from './hooks/useGithub';
import SearchHistory from './components/SearchHistory';
import { useTheme } from './context/ThemeContext';

function App() {
  //state to track what user has typed
  const [username, setUsername] = useState('');

  // state + fetch logic (custom hook)
  const { userData, repos, loading, error, fetchUser, clearHistory, history } =
    useGithub();

  //consume context
  const { isDark, toggleTheme } = useTheme();

  //calls button search triggers
  const handleSearch = () => {
    fetchUser(username);
  };

  //when user clicks history pill
  const handleHistorySelect = item => {
    fetchUser(item);
  };

  return (
    <div
      className={`min-h-screen flex flex-col pt-24 px-6  transition-colors duration-300
                   ${isDark ? 'bg-zinc-950' : 'bg-zinc-100'}`}
    >
      {/* NEW: fixed top-right button, outside content wrapper */}
      <button
        onClick={toggleTheme}
        className={`fixed top-4 right-4 text-xl px-3 py-2 rounded-lg border transition-colors z-50
                 ${
                   isDark
                     ? 'border-zinc-800 hover:border-zinc-600 text-zinc-400 bg-zinc-900'
                     : 'border-zinc-300 hover:border-zinc-400 text-zinc-600 bg-white'
                 }`}
      >
        {isDark ? '☀️' : '🌙'}
      </button>

      <div className="w-full max-w-2xl mx-auto px-4 flex flex-col items-center">
        <h1 className="text-orange-500 text-4xl font-bold">GitHub Finder</h1>

        <p className="text-zinc-500 text-sm mt-2 mb-10">
          Search any Github Profile
        </p>

        <div className="flex gap-2 w-full max-w-lg">
          {/* Saarch Bar */}
          <input
            type="text"
            value={username}
            onChange={e => setUsername(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            placeholder="Your Github Profile Plz..."
            className={`flex-1 border rounded-lg px-4 py-3 outline-none 
                       text-sm transition-colors
                       ${
                         isDark
                           ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-600 focus:border-orange-500'
                           : 'bg-white border-zinc-300 text-zinc-900 placeholder-zinc-400 focus:border-orange-500'
                       }`}
          />

          <button
            onClick={handleSearch}
            className="bg-orange-500 hover:bg-orange-400 active:bg-orange-600 
                     text-black font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
          >
            Search
          </button>
        </div>

        {/* History search bar */}
        <SearchHistory
          history={history}
          onSelect={handleHistorySelect}
          onClear={clearHistory}
        />

        {loading && (
          <p className="text-zinc-400 text-sm mt-8 animate-pulse">
            Fetching profile...
          </p>
        )}

        {/* Empty state */}

        {!loading && !userData && !error && (
          <div className="flex flex-col items-center mt-24 gap-3">
            <span className="text-5xl">🔍</span>
            <p
              className={`text-sm ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}
            >
              Search a GitHub username to get started
            </p>
          </div>
        )}

        {error && <p className="text-red-400 text-sm mt-8">{error}</p>}

        {/* passing userData as prop to ProfileCard component */}

        {loading && <Skeleton />}

        {!loading && userData && <ProfileCard user={userData} />}
        {!loading && repos.length > 0 && <RepoList repos={repos} />}
      </div>


      {/* footer :made by Rahulya */}
      <div className="w-full mt-24 pb-12 pt-24 flex flex-col items-center gap-2">
        <p
          className={`text-xs uppercase tracking-widest
                ${isDark ? 'text-zinc-600' : 'text-zinc-400'}`}
        >
          made by
        </p>

        <p
          className="text-[7vw] text-white select-none leading-none mb-0"
          style={{
            fontFamily: "'Press Start 2P', monospace",
            textShadow:
              '0 0 80px rgba(249, 115, 22, 0.9), 0 0 160px rgba(249, 115, 22, 0.6), 0 0 240px rgba(249, 115, 22, 0.3)',
          }}
        >
          Rahulya
        </p>
      </div>
    </div>
  );
}

export default App;
