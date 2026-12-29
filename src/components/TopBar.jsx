import React, { useEffect, useRef, useState } from 'react';
import { Search, X, Bell, MessageCircle, ChevronDown, TrendingUp, Clock, Moon, Sun, User, Settings, LogOut, Sparkles } from 'lucide-react';
import Logo from './Logo.jsx';
import { useStore } from '../state/store.jsx';
import { TRENDING_SEARCHES } from '../data/pins.js';

export default function TopBar({ route, navigate, onAuth, onOpenPin }) {
  const { state, toggleDarkMode, logout, markNotificationsRead } = useStore();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const searchRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setFocused(false);
      if (menuRef.current && !menuRef.current.contains(e.target)) { setMenuOpen(false); setNotifOpen(false); }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  useEffect(() => {
    if (route.name === 'search') setQuery(route.q || '');
    else if (route.name !== 'search') setQuery('');
  }, [route.name, route.q]);

  const submit = (q) => {
    const term = (q ?? query).trim();
    setFocused(false);
    if (term) navigate({ name: 'search', q: term });
  };

  const unread = state.notifications.filter(n => !n.read).length;
  const msgUnread = state.messages.reduce((a, m) => a + m.unread, 0);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <Logo onClick={() => navigate({ name: state.loggedIn ? 'home' : 'landing' })} />
        {state.loggedIn ? (
          <nav className="topbar-nav" aria-label="Primary">
            <button className={'topbar-pill' + (route.name === 'home' ? ' active' : '')} onClick={() => navigate({ name: 'home' })}>Home</button>
            <button className={'topbar-pill' + (route.name === 'explore' ? ' active' : '')} onClick={() => navigate({ name: 'explore' })}>Explore</button>
          </nav>
        ) : (
          <nav className="topbar-nav logged-out-nav">
            <button onClick={() => navigate({ name: 'explore' })}>Explore</button>
            <button onClick={() => onAuth('about')}>About</button>
            <button onClick={() => onAuth('business')}>Businesses</button>
            <button onClick={() => onAuth('create-info')}>Create</button>
            <button onClick={() => onAuth('news')}>News</button>
          </nav>
        )}
      </div>

      <div className="search-wrap" ref={searchRef}>
        <form className="search-bar" onSubmit={e => { e.preventDefault(); submit(); }}>
          <Search size={18} className="search-icon" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            placeholder="Search for ideas, recipes, fashion, etc."
            aria-label="Search PinVeen"
          />
          {query && <button type="button" className="icon-btn search-clear" onClick={() => { setQuery(''); submit(''); }} aria-label="Clear search"><X size={16} /></button>}
        </form>
        {focused && (
          <div className="search-dropdown">
            {!query ? (
              <>
                <div className="dropdown-label"><TrendingUp size={14} /> Trending searches</div>
                {TRENDING_SEARCHES.map(t => <button key={t} className="suggestion" onClick={() => submit(t)}><Search size={15} /> {t}</button>)}
              </>
            ) : (
              <>
                <button className="suggestion strong" onClick={() => submit()}><Search size={15} /> Search for <b>"{query}"</b></button>
                {TRENDING_SEARCHES.filter(t => t.toLowerCase().includes(query.toLowerCase())).slice(0, 5).map(t =>
                  <button key={t} className="suggestion" onClick={() => submit(t)}><TrendingUp size={15} /> {t}</button>
                )}
              </>
            )}
          </div>
        )}
      </div>

      <div className="topbar-right" ref={menuRef}>
        {state.loggedIn ? (
          <>
            <button className="icon-btn top-icon" onClick={() => { setNotifOpen(o => !o); setMenuOpen(false); markNotificationsRead(); }} aria-label="Updates">
              <Bell size={22} />{unread > 0 && <span className="badge-dot">{unread}</span>}
            </button>
            <button className="icon-btn top-icon" onClick={() => navigate({ name: 'messages' })} aria-label="Messages">
              <MessageCircle size={22} />{msgUnread > 0 && <span className="badge-dot">{msgUnread}</span>}
            </button>
            <button className="avatar-btn" onClick={() => { setMenuOpen(o => !o); setNotifOpen(false); }} aria-label="Account menu">
              <span className="avatar-circle">{state.user.name[0].toUpperCase()}</span>
              <ChevronDown size={14} />
            </button>

            {notifOpen && (
              <div className="popover notif-popover">
                <div className="popover-title">Updates <button className="link-btn" onClick={() => { setNotifOpen(false); navigate({ name: 'updates' }); }}>See all</button></div>
                {state.notifications.slice(0, 4).map(n => <div key={n.id} className="notif-item"><span className="notif-emoji">{n.type === 'save' ? '📌' : n.type === 'comment' ? '💬' : '✨'}</span><span>{n.text}<small>{n.time}</small></span></div>)}
              </div>
            )}
            {menuOpen && (
              <div className="popover account-popover">
                <div className="account-head"><span className="avatar-circle lg">{state.user.name[0].toUpperCase()}</span><div><b>{state.user.name}</b><small>@{state.user.handle}</small></div></div>
                <button onClick={() => { setMenuOpen(false); navigate({ name: 'profile' }); }}><User size={18} /> Profile</button>
                <button onClick={() => { setMenuOpen(false); toggleDarkMode(); }}>{state.darkMode ? <Sun size={18} /> : <Moon size={18} />} {state.darkMode ? 'Light mode' : 'Dark mode'}</button>
                <button onClick={() => { setMenuOpen(false); navigate({ name: 'settings' }); }}><Settings size={18} /> Settings</button>
                <div className="popover-divider" />
                <button onClick={() => { setMenuOpen(false); logout(); }}><LogOut size={18} /> Log out</button>
              </div>
            )}
          </>
        ) : (
          <>
            <button className="btn btn-dark" onClick={() => onAuth('login')}>Log in</button>
            <button className="btn btn-red" onClick={() => onAuth('signup')}>Sign up</button>
            <button className="icon-btn" onClick={() => onAuth('more')} aria-label="More"><ChevronDown size={18} /></button>
          </>
        )}
      </div>
    </header>
  );
}
