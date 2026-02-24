import { useEffect, useState } from 'react';

function useGithub() {
  const [userData, setUserData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // load history from local storage on 1st render
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('gh_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  //whenever history changes , save it to localstorage
  useEffect(() => {
    localStorage.setItem('gh_history', JSON.stringify(history));
  }, [history]);

  const fetchUser = async username => {
    if (!username.trim()) return;

    setLoading(true);
    setError(null);
    setUserData(null);
    setRepos([]);

    try {
      const [userResponse, reposResponse] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        fetch(
          `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
        ),
      ]);

      if (!userResponse.ok) throw new Error('No Existence of user');

      const userJson = await userResponse.json();
      const reposJson = await reposResponse.json();

      setUserData(userJson);
      setRepos(reposJson);

      // add to history on successful fetch
      setHistory(prev => {
        const filtered = prev.filter(h => h !== username);
        return [username, ...filtered].slice(0, 5);
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // clear history
  const clearHistory = () => {
    setHistory([]);
  };

  return { userData, repos, error, loading, fetchUser, history, clearHistory };
}

export default useGithub;
