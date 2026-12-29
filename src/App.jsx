import React, { useCallback, useEffect, useState } from 'react';
import TopBar from './components/TopBar.jsx';
import Sidebar from './components/Sidebar.jsx';
import MobileNav from './components/MobileNav.jsx';
import Toast from './components/Toast.jsx';
import PinModal from './components/PinModal.jsx';
import CreatePinModal from './components/CreatePinModal.jsx';
import AuthModal from './components/AuthModal.jsx';
import HomeFeed from './pages/HomeFeed.jsx';
import ExplorePage from './pages/ExplorePage.jsx';
import SearchResults from './pages/SearchResults.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import { UpdatesPage, MessagesPage, SettingsPage } from './pages/SecondaryPages.jsx';
import LandingPage from './pages/LandingPage.jsx';
import { useStore } from './state/store.jsx';

function parseHash() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  if (!h) return { name: 'home' };
  const [path, qs] = h.split('?');
  const parts = path.split('/').filter(Boolean);
  const params = new URLSearchParams(qs || '');
  if (parts[0] === 'pin') return { name: 'pin', id: parts[1] };
  if (parts[0] === 'board') return { name: 'board', id: parts[1] };
  if (parts[0] === 'search') return { name: 'search', q: params.get('q') || '' };
  if (['home','explore','saved','profile','create','updates','messages','settings','landing'].includes(parts[0])) return { name: parts[0] };
  return { name: 'home' };
}

export default function App() {
  const { state, getPin } = useStore();
  const [route, setRoute] = useState(parseHash);
  const [authMode, setAuthMode] = useState(null);
  const [infoModal, setInfoModal] = useState(null);
  const previousRoute = React.useRef({ name: 'home' });

  const navigate = useCallback((r) => {
    if (r.name === 'create') { setRoute(prev => { previousRoute.current = prev; return r; }); return; }
    if (r.name === 'pin') {
      location.hash = '#/pin/' + r.id;
      return;
    }
    const hash = r.name === 'home' ? '#/' : r.name === 'search' ? '#/search?q=' + encodeURIComponent(r.q || '') : '#/' + r.name + (r.id ? '/' + r.id : '');
    if (location.hash === hash) setRoute(r);
    else location.hash = hash;
  }, []);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!state.loggedIn && route.name !== 'landing' && route.name !== 'explore') {
      location.hash = '#/landing';
    } else if (state.loggedIn && route.name === 'landing') {
      location.hash = '#/';
    }
  }, [state.loggedIn, route.name]);

  const openPin = (id) => navigate({ name: 'pin', id });
  const closePin = () => {
    const back = previousRoute.current?.name && previousRoute.current.name !== 'pin' ? previousRoute.current : { name: 'home' };
    history.replaceState(null, '', location.pathname + location.search + (back.name === 'home' ? '#/' : '#/' + back.name));
    setRoute(back);
  };
  const onAuth = (mode) => {
    if (['about','business','create-info','news','more'].includes(mode)) {
      setInfoModal(mode);
    } else setAuthMode(mode);
  };

  const activePin = route.name === 'pin' ? getPin(route.id) : null;
  const shell = state.loggedIn;

  const renderPage = () => {
    switch (route.name) {
      case 'home': return <HomeFeed onOpen={openPin} navigate={navigate} />;
      case 'explore': return <ExplorePage onOpen={openPin} navigate={navigate} />;
      case 'search': return <SearchResults query={route.q} onOpen={openPin} navigate={navigate} />;
      case 'saved': return <ProfilePage variant="saved" onOpen={openPin} navigate={navigate} />;
      case 'board': return <ProfilePage variant="board" boardId={route.id} onOpen={openPin} navigate={navigate} />;
      case 'profile': return <ProfilePage variant="profile" onOpen={openPin} navigate={navigate} />;
      case 'updates': return <UpdatesPage navigate={navigate} />;
      case 'messages': return <MessagesPage />;
      case 'settings': return <SettingsPage />;
      case 'create': return <CreatePinModal onClose={() => navigate(previousRoute.current)} onCreated={(pin) => navigate({ name: 'profile' })} />;
      case 'landing': return <LandingPage onAuth={onAuth} navigate={navigate} />;
      default: return <HomeFeed onOpen={openPin} navigate={navigate} />;
    }
  };

  return (
    <div className={'app' + (shell ? ' logged-in' : ' logged-out')}>
      <TopBar route={route} navigate={navigate} onAuth={onAuth} />
      <div className="app-body">
        {shell && <Sidebar route={route} navigate={navigate} />}
        <main className="main-content">{renderPage()}</main>
      </div>
      {shell && <MobileNav route={route} navigate={navigate} />}
      {activePin && <PinModal pin={activePin} onClose={closePin} onSelectPin={openPin} navigate={navigate} />}
      {authMode && <AuthModal mode={authMode} onClose={() => setAuthMode(null)} />}
      {infoModal && (
        <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setInfoModal(null); }}>
          <div className="board-modal info-modal"><div className="board-modal-head"><h2>About PinVeen</h2><button className="round-btn" onClick={() => setInfoModal(null)}>✕</button></div>
          <p>PinVeen is a visual discovery experience — find recipes, home inspiration, style, travel ideas and more, then save them to boards you can call your own.</p>
          <p className="muted">Design reconstructed with REA (Reverse Engineer Anything) evidence from Pinterest's live interface, reimagined as PinVeen.</p>
          <button className="btn btn-red" onClick={() => { setInfoModal(null); setAuthMode('signup'); }}>Join PinVeen for free</button></div>
        </div>
      )}
      <Toast />
    </div>
  );
}