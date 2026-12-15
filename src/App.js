import React, { useEffect, useState } from 'react';
import { useRoutes } from 'react-router-dom';
import route from './routes';
import Topbar from './component/topbar/topbar';
import Sidebar from './component/sidebar/Sidebar';
import './App.css';

function App() {
  const routes = useRoutes(route);
  const [theme, setTheme] = useState(() => localStorage.getItem('dashboard-theme') || 'light');

  useEffect(() => {
    localStorage.setItem('dashboard-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className={`appShell theme-${theme}`}>
      <Topbar theme={theme} onToggleTheme={() => setTheme(current => current === 'light' ? 'dark' : 'light')} />
      <div className="appLayout">
        <Sidebar />
        <main className="mainContent">{routes}</main>
      </div>
    </div>
  );
}

export default App;
