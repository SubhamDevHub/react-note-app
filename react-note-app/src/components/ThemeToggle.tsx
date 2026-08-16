import { useEffect, useState } from 'react';

function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);

    localStorage.setItem(
      'theme',
      darkMode ? 'dark' : 'light',
    );
  }, [darkMode]);

  return (
    <button
      type="button"
      className="theme-button"
      onClick={() => setDarkMode((current) => !current)}
      aria-label={
        darkMode
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }
      title={
        darkMode
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }
    >
      {darkMode ? '☀️' : '🌙'}
    </button>
  );
}

export default ThemeToggle;