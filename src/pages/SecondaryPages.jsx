import React, { useState } from 'react';
import { Bell, MessageCircle, Send, Moon, Sun, User, Trash2, Check, Shield, Smartphone, HelpCircle, Sparkles } from 'lucide-react';
import { useStore } from '../state/store.jsx';

export function UpdatesPage({ navigate }) {
  const { state, markNotificationsRead } = useStore();
  return (
    <div className="page simple-page">
      <div className="simple-head"><h1>Updates</h1><button className="link-btn" onClick={markNotificationsRead}>Mark all as read</button></div>
      <div className="notifications-list">
        {state.notifications.map(n => <div key={n.id} className={'notification-card' + (n.read ? '' : ' unread')} onClick={() => navigate({ name: 'profile' })}>
          <span className="notif-emoji lg">{n.type === 'save' ? '📌' : n.type === 'comment' ? '💬' : '✨'}</span>
          <div><p>{n.text}</p><small>{n.time} ago</small></div>
          {!n.read && <span className="unread-dot" />}
        </div>)}
      </div>
    </div>
  );
}

export function MessagesPage() {
  const { state, sendMessage, toast } = useStore();
  const [activeId, setActiveId] = useState(state.messages[0]?.id);
  const [text, setText] = useState('');
  const active = state.messages.find(m => m.id === activeId) || state.messages[0];

  return (
    <div className="page messages-page">
      <div className="messages-shell">
        <div className="messages-list">
          <h2>Messages</h2>
          {state.messages.map(m => <button key={m.id} className={'message-row' + (active?.id === m.id ? ' active' : '')} onClick={() => setActiveId(m.id)}>
            <span className="creator-avatar">{m.user[0]}</span>
            <span className="message-preview"><b>{m.user}</b><small>{m.text}</small></span>
            {m.unread > 0 && <span className="badge-dot">{m.unread}</span>}
          </button>)}
        </div>
        <div className="message-thread">
          {active ? <>
            <div className="thread-head"><span className="creator-avatar">{active.user[0]}</span><b>{active.user}</b><button className="link-btn" onClick={() => toast('Conversation archived')}>Archive</button></div>
            <div className="thread-body">
              {active.thread.map((msg, i) => <div key={i} className={'bubble' + (msg.from === state.user.name ? ' me' : '')}><p>{msg.text}</p><small>{msg.time}</small></div>)}
            </div>
            <form className="thread-form" onSubmit={e => { e.preventDefault(); sendMessage(active.id, text); setText(''); }}>
              <input value={text} onChange={e => setText(e.target.value)} placeholder="Write a message..." />
              <button type="submit" className="round-btn red" disabled={!text.trim()} aria-label="Send"><Send size={18} /></button>
            </form>
          </> : <div className="empty-state"><MessageCircle size={36} /><h2>Your messages</h2><p>Start a conversation with someone on PinVeen.</p></div>}
        </div>
      </div>
    </div>
  );
}

export function SettingsPage() {
  const { state, toggleDarkMode, updateUser, toast } = useStore();
  const [name, setName] = useState(state.user.name);
  const [bio, setBio] = useState(state.user.bio);
  return (
    <div className="page simple-page settings-page">
      <h1>Settings</h1>
      <div className="settings-card">
        <h2>Account</h2>
        <label>Display name<input value={name} onChange={e => setName(e.target.value)} /></label>
        <label>Bio<textarea value={bio} onChange={e => setBio(e.target.value)} rows={2} /></label>
        <button className="btn btn-red" onClick={() => updateUser({ name: name.trim() || state.user.name, bio })}>Save profile</button>
      </div>
      <div className="settings-card">
        <h2>Appearance</h2>
        <button className="settings-row" onClick={toggleDarkMode}><span>{state.darkMode ? <Sun size={20} /> : <Moon size={20} />} {state.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}</span><span className="toggle-pill">{state.darkMode ? 'On' : 'Off'}</span></button>
        <div className="settings-row static"><span><User size={20} /> Personalized feed</span><span className="toggle-pill on">On</span></div>
        <div className="settings-row static"><span><Shield size={20} /> Privacy & data</span><span className="muted">Manage</span></div>
        <div className="settings-row static"><span><Smartphone size={20} /> Get the PinVeen app</span><span className="muted">iOS · Android</span></div>
        <div className="settings-row static"><span><HelpCircle size={20} /> Help Center</span><span className="muted">Support</span></div>
      </div>
      <p className="settings-foot"><Sparkles size={14} /> PinVeen — a handcrafted visual discovery experience · REA-assisted design reconstruction</p>
    </div>
  );
}