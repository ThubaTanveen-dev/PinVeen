import React from 'react';
import { Home, Compass, PlusSquare, Bell, MessageCircle, Bookmark, User, MoreHorizontal, ChevronRight, Settings, Smartphone, Sparkles } from 'lucide-react';
import { useStore } from '../state/store.jsx';

export default function Sidebar({ route, navigate }) {
  const { state, allPins } = useStore();
  const savedCount = Object.keys(state.saved).length;
  const unread = state.notifications.filter(n => !n.read).length;
  const msgUnread = state.messages.reduce((a, m) => a + m.unread, 0);

  const nav = [
    { name: 'home', label: 'Home', icon: Home, active: route.name === 'home' },
    { name: 'explore', label: 'Explore', icon: Compass, active: route.name === 'explore' },
    { name: 'create', label: 'Create', icon: PlusSquare, action: true },
    { name: 'updates', label: 'Updates', icon: Bell, badge: unread, active: route.name === 'updates' },
    { name: 'messages', label: 'Messages', icon: MessageCircle, badge: msgUnread, active: route.name === 'messages' },
    { name: 'saved', label: 'Saved', icon: Bookmark, badge: savedCount, active: route.name === 'saved' },
    { name: 'profile', label: 'Profile', icon: User, active: route.name === 'profile' }
  ];

  const boardPins = (board) => {
    const ids = Object.keys(state.saved).filter(id => state.saved[id] === board.id);
    return ids.map(id => allPins.find(p => p.id === id)).filter(Boolean).slice(0, 4);
  };

  return (
    <aside className="sidebar" aria-label="Sidebar navigation">
      <div className="sidebar-scroll">
        {nav.map(item => {
          const Icon = item.icon;
          return (
            <button key={item.name}
              className={'side-item' + (item.active ? ' active' : '') + (item.action ? ' create-item' : '')}
              onClick={() => item.action ? navigate({ name: 'create' }) : navigate({ name: item.name })}>
              <span className="side-icon"><Icon size={24} strokeWidth={item.active ? 2.7 : 2} /></span>
              <span className="side-label">{item.label}</span>
              {item.badge > 0 && <span className="side-count">{item.badge}</span>}
            </button>
          );
        })}
        <button className="side-item" onClick={() => navigate({ name: 'settings' })}>
          <span className="side-icon"><MoreHorizontal size={24} /></span><span className="side-label">More</span>
        </button>

        <div className="sidebar-divider" />
        <div className="sidebar-heading"><span>Your boards</span><button className="tiny-link" onClick={() => navigate({ name: 'saved' })}>See all</button></div>
        {state.boards.slice(0, 5).map(board => {
          const covers = boardPins(board);
          return (
            <button key={board.id} className="board-mini" onClick={() => navigate({ name: 'board', id: board.id })}>
              <span className="board-mini-thumb">
                {covers.length ? <img src={covers[0].image} alt="" /> : <span className="thumb-placeholder"><Bookmark size={16} /></span>}
              </span>
              <span className="board-mini-name">{board.name}</span>
            </button>
          );
        })}

        <button className="side-item sidebar-bottom-link" onClick={() => navigate({ name: 'settings' })}>
          <span className="side-icon"><Settings size={22} /></span><span className="side-label">Settings</span>
        </button>
      </div>
      <div className="sidebar-footer">
        <button onClick={() => navigate({ name: 'settings' })}><Smartphone size={18} /> Get the app</button>
        <p className="sidebar-hint"><Sparkles size={14} /> Made with love on PinVeen</p>
      </div>
    </aside>
  );
}
