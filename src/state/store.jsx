import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_PINS, BOARD_NAMES } from '../data/pins.js';

const KEY = 'pinveen_state_v1';
const StoreContext = createContext(null);

const DEFAULT_BOARDS = BOARD_NAMES.slice(0, 6).map((name, i) => ({
  id: 'board-' + (i + 1),
  name,
  description: ['A little collection of everything I love', 'Ideas for the next project', 'Saving this for later', 'Things that make me smile', 'Dreaming and planning', 'Little details worth keeping'][i],
  private: false,
  coverPinIds: [],
  createdAt: Date.now() - (i + 1) * 86400000
}));

const DEFAULT_STATE = {
  loggedIn: true,
  darkMode: false,
  user: {
    name: 'Ava Chen',
    handle: 'avachen',
    email: 'ava@pinveen.com',
    bio: 'Collecting little moments of beauty, cozy corners and good recipes ✨',
    followers: 1284,
    following: 342,
    avatarColor: '#e60023'
  },
  saved: { 'pin-001': 'board-1', 'pin-006': 'board-2', 'pin-012': 'board-3', 'pin-019': 'board-1', 'pin-024': 'board-4' },
  liked: ['pin-002', 'pin-008'],
  boards: DEFAULT_BOARDS,
  comments: {
    'pin-001': [
      { id: 'c1', user: 'Maya Patel', text: 'This color palette is everything 😍', time: '2 days ago' },
      { id: 'c2', user: 'Nora Ellis', text: 'Saving this for my living room refresh!', time: '1 day ago' }
    ]
  },
  createdPins: [],
  notifications: [
    { id: 'n1', type: 'save', text: 'Maya Patel saved your pin "Warm neutral living room ideas"', time: '12m', read: false },
    { id: 'n2', type: 'comment', text: 'Clara Jensen commented: "Love this idea!"', time: '1h', read: false },
    { id: 'n3', type: 'follow', text: 'Studio Lumen started following you', time: '3h', read: true },
    { id: 'n4', type: 'save', text: '14 people saved your pins this week', time: '1d', read: true }
  ],
  messages: [
    { id: 'm1', user: 'Maya Patel', unread: 2, text: 'Hey! Do you have more inspo for the cozy reading nook?', thread: [
      { from: 'Maya Patel', text: 'Hey! Do you have more inspo for the cozy reading nook?', time: '10:24 AM' }
    ]},
    { id: 'm2', user: 'Studio Lumen', unread: 0, text: 'Thanks for sharing our board! ✨', thread: [
      { from: 'Studio Lumen', text: 'Thanks for sharing our board! ✨', time: 'Yesterday' }
    ]}
  ]
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed, user: { ...DEFAULT_STATE.user, ...(parsed.user || {}) } };
  } catch { return DEFAULT_STATE; }
}

export function StoreProvider({ children }) {
  const [state, setState] = useState(load);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  }, [state]);

  useEffect(() => {
    document.documentElement.dataset.theme = state.darkMode ? 'dark' : 'light';
  }, [state.darkMode]);

  const toast = (message, action) => {
    const id = 't' + Date.now() + Math.random();
    setToasts(t => [...t, { id, message, action }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3200);
  };

  const allPins = useMemo(() => [...state.createdPins, ...INITIAL_PINS], [state.createdPins]);

  const actions = {
    toast,
    getPin: (id) => allPins.find(p => p.id === id),
    isSaved: (id) => Boolean(state.saved[id]),
    isLiked: (id) => state.liked.includes(id),

    savePin: (pinId, boardId) => {
      const board = state.boards.find(b => b.id === boardId) || state.boards[0];
      setState(s => {
        const next = { ...s.saved };
        if (next[pinId] === board.id) delete next[pinId];
        else next[pinId] = board.id;
        return { ...s, saved: next };
      });
      toast(state.saved[pinId] ? 'Removed from board' : 'Saved to ' + board.name);
    },
    unsavePin: (pinId) => {
      setState(s => { const next = { ...s.saved }; delete next[pinId]; return { ...s, saved: next }; });
      toast('Removed from board');
    },
    toggleLike: (pinId) => {
      const liked = state.liked.includes(pinId);
      setState(s => ({ ...s, liked: liked ? s.liked.filter(x => x !== pinId) : [...s.liked, pinId] }));
      if (!liked) toast('Liked this pin');
    },
    addComment: (pinId, text) => {
      if (!text.trim()) return;
      const c = { id: 'c' + Date.now(), user: state.user.name, text: text.trim(), time: 'just now' };
      setState(s => ({ ...s, comments: { ...s.comments, [pinId]: [...(s.comments[pinId] || []), c] } }));
      toast('Comment added');
    },
    createBoard: (name, description, isPrivate) => {
      const id = 'board-' + Date.now();
      setState(s => ({ ...s, boards: [{ id, name: name.trim(), description, private: isPrivate, coverPinIds: [], createdAt: Date.now() }, ...s.boards] }));
      toast('Board "' + name.trim() + '" created');
      return id;
    },
    deleteBoard: (id) => {
      setState(s => {
        const nextSaved = { ...s.saved };
        Object.keys(nextSaved).forEach(k => { if (nextSaved[k] === id) delete nextSaved[k]; });
        return { ...s, boards: s.boards.filter(b => b.id !== id), saved: nextSaved };
      });
      toast('Board deleted');
    },
    createPin: (pin) => {
      const newPin = {
        ...pin,
        id: 'custom-' + Date.now(),
        author: state.user.name,
        handle: state.user.handle,
        saves: 0,
        likes: 0,
        domain: 'pinveen.com',
        createdAt: Date.now()
      };
      setState(s => ({ ...s, createdPins: [newPin, ...s.createdPins] }));
      toast('Pin published to PinVeen!');
      return newPin;
    },
    updateUser: (patch) => {
      setState(s => ({ ...s, user: { ...s.user, ...patch } }));
      toast('Profile updated');
    },
    toggleDarkMode: () => setState(s => ({ ...s, darkMode: !s.darkMode })),
    login: (email, name) => {
      setState(s => ({ ...s, loggedIn: true, user: { ...s.user, email: email || s.user.email, name: name || s.user.name } }));
      toast('Welcome back to PinVeen!');
    },
    logout: () => { setState(s => ({ ...s, loggedIn: false })); toast('Logged out'); },
    markNotificationsRead: () => setState(s => ({ ...s, notifications: s.notifications.map(n => ({ ...n, read: true })) })),
    sendMessage: (threadId, text) => {
      if (!text.trim()) return;
      setState(s => ({ ...s, messages: s.messages.map(m => m.id === threadId ? { ...m, text: text.trim(), thread: [...m.thread, { from: s.user.name, text: text.trim(), time: 'Just now' }] } : m) }));
    }
  };

  return <StoreContext.Provider value={{ state, allPins, toasts, ...actions }}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
