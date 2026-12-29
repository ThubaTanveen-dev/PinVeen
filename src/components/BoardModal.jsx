import React, { useEffect, useState } from 'react';
import { X, Lock, Globe } from 'lucide-react';
import { useStore } from '../state/store.jsx';

export default function BoardModal({ onClose }) {
  const { createBoard } = useStore();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isPrivate, setPrivate] = useState(false);

  useEffect(() => {
    const key = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', key);
    document.body.classList.add('modal-open');
    return () => { document.removeEventListener('keydown', key); document.body.classList.remove('modal-open'); };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="board-modal" role="dialog" aria-modal="true">
        <div className="board-modal-head"><h2>Create board</h2><button className="round-btn" onClick={onClose} aria-label="Close"><X size={20} /></button></div>
        <form onSubmit={e => { e.preventDefault(); if (!name.trim()) return; createBoard(name, description, isPrivate); onClose(); }}>
          <label>Board name <span className="req">*</span><input value={name} onChange={e => setName(e.target.value)} placeholder='Like "Dream Home" or "Recipes to Try"' required autoFocus /></label>
          <label>Description<textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="What's this board about?" rows={3} /></label>
          <button type="button" className="privacy-toggle" onClick={() => setPrivate(v => !v)}>
            <span className="privacy-icon">{isPrivate ? <Lock size={20} /> : <Globe size={20} />}</span>
            <span><b>{isPrivate ? 'Private' : 'Public'}</b><small>{isPrivate ? 'Only you can see this board' : 'Anyone can see this board'}</small></span>
          </button>
          <div className="board-modal-actions"><button type="button" className="btn btn-gray" onClick={onClose}>Cancel</button><button type="submit" className="btn btn-red" disabled={!name.trim()}>Create</button></div>
        </form>
      </div>
    </div>
  );
}
