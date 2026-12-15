import React from 'react';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import './topbar.css';

export default function Topbar({ theme, onToggleTheme }) {
  return (
    <header className="topbar">
      <div className="topWrapper">
        <a className="brand" href="/" aria-label="Erfan dashboard home">
          <span className="brandMark">E</span>
          <span className="brandText">ERFAN<span> / ADMIN</span></span>
        </a>
        <div className="topSearch">
          <SearchRoundedIcon />
          <input aria-label="Search dashboard" placeholder="Search anything..." />
          <kbd>⌘ K</kbd>
        </div>
        <div className="topRight">
          <button className="topAction themeToggle" onClick={onToggleTheme} aria-label="Toggle color theme" title="Toggle theme">
            {theme === 'dark' ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
          </button>
          <button className="topAction notificationAction" aria-label="Notifications">
            <NotificationsNoneRoundedIcon />
            <span className="notificationDot" />
          </button>
          <div className="profileMenu">
            <img src="/images/image1.png" alt="Erfan profile" className="topAvatar" />
            <div className="profileMeta"><strong>Erfan Esmkhani</strong><span>Administrator</span></div>
            <KeyboardArrowDownRoundedIcon className="profileChevron" />
          </div>
        </div>
      </div>
    </header>
  );
}
