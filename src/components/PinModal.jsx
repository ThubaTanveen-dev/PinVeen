import React, { useEffect, useState } from 'react';
import { X, Share2, MoreHorizontal, Heart, Check, Bookmark, Send, ExternalLink, ChevronDown, Plus } from 'lucide-react';
import { useStore } from '../state/store.jsx';
import MasonryGrid from './MasonryGrid.jsx';

export default function PinModal({ pin, onClose, onSelectPin, navigate }) {
  const { state, allPins, savePin, unsavePin, toggleLike, addComment, createBoard, toast } = useStore();
  const [comment, setComment] = useState('');
  const [boardPicker, setBoardPicker] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const saved = Boolean(state.saved[pin.id]);
  const liked = state.liked.includes(pin.id);
  const board = state.boards.find(b => b.id === state.saved[pin.id]);
  const comments = state.comments[pin.id] || [];
  const related = allPins.filter(p => p.id !== pin.id && (p.category === pin.category || p.tags?.some(t => pin.tags?.includes(t)))).slice(0, 16);

  useEffect(() => {
    const key = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', key);
    document.body.classList.add('modal-open');
    return () => { document.removeEventListener('keydown', key); document.body.classList.remove('modal-open'); };
  }, [onClose]);

  const share = () => {
    const url = location.origin + '/#/pin/' + pin.id;
    navigator.clipboard?.writeText(url).then(() => toast('Link copied to clipboard')).catch(() => toast('Pin link ready'));
    setMoreOpen(false);
  };

  return (
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="pin-modal" role="dialog" aria-modal="true" aria-label={pin.title}>
        <div className="pin-modal-card">
          <div className="pin-modal-image">
            <img src={pin.image} alt={pin.title} />
            <span className="pin-image-category" onClick={() => { onClose(); navigate({ name: 'search', q: pin.category }); }}>{pin.category}</span>
          </div>
          <div className="pin-modal-detail">
            <div className="pin-modal-actions">
              <div className="pin-modal-actions-left">
                <button className="round-btn" onClick={() => setMoreOpen(v => !v)} aria-label="More"><MoreHorizontal size={20} /></button>
                <button className="round-btn" onClick={share} aria-label="Share"><Share2 size={19} /></button>
                <button className="round-btn" onClick={() => toggleLike(pin.id)} aria-label="Like"><Heart size={19} fill={liked ? '#e60023' : 'none'} color={liked ? '#e60023' : 'currentColor'} /></button>
              </div>
              <div className="pin-modal-actions-right">
                <button className="btn btn-red save-modal-btn" onClick={() => { if (saved) unsavePin(pin.id); else setBoardPicker(v => !v); }}>
                  {saved ? <><Check size={16} strokeWidth={3} /> Saved</> : 'Save'}
                </button>
                <button className="round-btn" onClick={onClose} aria-label="Close"><X size={20} /></button>
              </div>
            </div>

            {boardPicker && (
              <div className="modal-board-picker">
                <div className="picker-title">Save to board</div>
                {state.boards.map(b => {
                  const coverId = Object.keys(state.saved).find(id => state.saved[id] === b.id);
                  const coverPin = coverId ? allPins.find(p => p.id === coverId) : null;
                  return <button key={b.id} className="picker-row" onClick={() => { savePin(pin.id, b.id); setBoardPicker(false); }}>
                    <span className="picker-thumb">{coverPin ? <img src={coverPin.image} alt="" /> : <Bookmark size={16} />}</span>
                    <span>{b.name}</span>{state.saved[pin.id] === b.id && <Check size={16} className="picker-check" />}
                  </button>;
                })}
                <button className="picker-row create" onClick={() => { const id = createBoard('New board ' + (state.boards.length + 1), '', false); savePin(pin.id, id); setBoardPicker(false); }}>
                  <span className="picker-thumb plus"><Plus size={16} /></span><span>Create board</span>
                </button>
              </div>
            )}
            {moreOpen && (
              <div className="pin-menu modal-more" onClick={e => e.stopPropagation()}>
                <button onClick={() => { setMoreOpen(false); navigate({ name: 'search', q: pin.category }); }}>More like this</button>
                <button onClick={share}>Copy pin link</button>
                <button onClick={() => { setMoreOpen(false); onClose(); toast('Hidden from your feed'); }}>Hide this pin</button>
              </div>
            )}

            <div className="pin-modal-scroll">
              <a className="pin-source" href={pin.link} target="_blank" rel="noreferrer" onClick={e => e.preventDefault()}>
                <ExternalLink size={14} /> {pin.link}
              </a>
              <h1>{pin.title}</h1>
              <p className="pin-modal-desc">{pin.description}</p>
              {pin.tags?.length > 0 && <div className="pin-tags">{pin.tags.map(t => <button key={t} className="tag-chip" onClick={() => { onClose(); navigate({ name: 'search', q: t }); }}>#{t.replace(/\s+/g, '')}</button>)}</div>}

              <div className="pin-creator-row">
                <span className="creator-avatar" style={{ background: ['#e60023','#7c5cff','#0f9d7a','#f59e0b'][pin.title.length % 4] }}>{pin.author[0]}</span>
                <div className="creator-info"><b>{pin.author}</b><small>@{pin.handle} · 2.4k followers</small></div>
                <button className="btn btn-gray" onClick={() => toast('Following ' + pin.author)}>Follow</button>
              </div>

              {saved && <button className="saved-to-row" onClick={() => { onClose(); navigate({ name: 'board', id: board?.id }); }}><Bookmark size={16} fill="currentColor" /> Saved to <b>{board?.name || 'Ideas'}</b><ChevronDown size={14} /></button>}

              <div className="comments-section">
                <h3>Comments <span>{comments.length}</span></h3>
                {comments.length === 0 ? <p className="empty-comments">Be the first to share what you think ✨</p> :
                  comments.map(c => <div className="comment" key={c.id}>
                    <span className="mini-avatar">{c.user[0]}</span>
                    <div><div><b>{c.user}</b> <small>{c.time}</small></div><p>{c.text}</p></div>
                  </div>)
                }
              </div>
            </div>

            <form className="comment-form" onSubmit={e => { e.preventDefault(); addComment(pin.id, comment); setComment(''); }}>
              <span className="mini-avatar">{state.user.name[0]}</span>
              <input value={comment} onChange={e => setComment(e.target.value)} placeholder="Add a comment..." aria-label="Add a comment" />
              <button type="submit" className="icon-btn" disabled={!comment.trim()} aria-label="Send comment"><Send size={18} /></button>
            </form>
          </div>
        </div>

        <div className="pin-modal-more">
          <h2>More like this</h2>
          <MasonryGrid pins={related} onOpen={(id) => onSelectPin?.(id)} navigate={(r) => { onClose(); navigate(r); }} />
        </div>
      </div>
    </div>
  );
}
