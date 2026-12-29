import React, { useState } from 'react';
import { Bookmark, MoreHorizontal, Share2, Heart, Check, Plus, ExternalLink } from 'lucide-react';
import { useStore } from '../state/store.jsx';

export default function PinCard({ pin, onOpen, navigate }) {
  const { state, allPins, savePin, toggleLike, createBoard, toast } = useStore();
  const [picker, setPicker] = useState(false);
  const [menu, setMenu] = useState(false);
  const saved = Boolean(state.saved[pin.id]);
  const liked = state.liked.includes(pin.id);
  const currentBoard = state.boards.find(b => b.id === state.saved[pin.id]);
  const ratio = pin.width && pin.height ? pin.height / pin.width : 1.35;

  const handleSave = (e) => {
    e.stopPropagation();
    if (saved) { savePin(pin.id, state.saved[pin.id]); return; }
    setPicker(v => !v);
  };

  const share = (e) => {
    e.stopPropagation();
    const url = location.origin + '/#/pin/' + pin.id;
    navigator.clipboard?.writeText(url).then(() => toast('Link copied to clipboard')).catch(() => toast('Pin link ready to share'));
    setMenu(false);
  };

  return (
    <article className="pin-card" onClick={() => onOpen(pin.id)}>
      <div className="pin-media" style={{ aspectRatio: '1 / ' + Math.min(Math.max(ratio, 0.55), 2.6).toFixed(3) }}>
        <img src={pin.image} alt={pin.title} loading="lazy" />
        <div className="pin-overlay">
          <div className="pin-overlay-top">
            <button className="save-btn" onClick={handleSave}>
              {saved ? <><Check size={15} strokeWidth={3} /> Saved</> : 'Save'}
            </button>
            <div className="pin-top-actions" onClick={e => e.stopPropagation()}>
              <button className="round-glass" onClick={share} aria-label="Share"><Share2 size={17} /></button>
              <button className="round-glass" onClick={() => setMenu(v => !v)} aria-label="More options"><MoreHorizontal size={18} /></button>
            </div>
          </div>
          <div className="pin-overlay-bottom">
            <span className="visit-pill"><ExternalLink size={12} /> {pin.domain || 'pinveen.com'}</span>
            <button className="round-glass" onClick={e => { e.stopPropagation(); toggleLike(pin.id); }} aria-label="Like">
              <Heart size={17} fill={liked ? '#e60023' : 'none'} color={liked ? '#e60023' : '#fff'} />
            </button>
          </div>
        </div>

        {picker && (
          <div className="board-picker" onClick={e => e.stopPropagation()}>
            <div className="picker-title">Save to board</div>
            {state.boards.map(b => {
              const cover = Object.keys(state.saved).find(id => state.saved[id] === b.id);
              const coverPin = cover ? allPins.find(p => p.id === cover) : null;
              return <button key={b.id} className="picker-row" onClick={() => { savePin(pin.id, b.id); setPicker(false); }}>
                <span className="picker-thumb">{coverPin ? <img src={coverPin.image} alt="" /> : <Bookmark size={16} />}</span>
                <span>{b.name}</span>
                {state.saved[pin.id] === b.id && <Check size={16} className="picker-check" />}
              </button>;
            })}
            <button className="picker-row create" onClick={() => {
              const name = 'New board ' + (state.boards.length + 1);
              const id = createBoard(name, '', false);
              savePin(pin.id, id);
              setPicker(false);
            }}><span className="picker-thumb plus"><Plus size={16} /></span><span>Create board</span></button>
          </div>
        )}

        {menu && (
          <div className="pin-menu" onClick={e => e.stopPropagation()}>
            <button onClick={() => { setMenu(false); onOpen(pin.id); }}>Open pin</button>
            <button onClick={() => { setMenu(false); toggleLike(pin.id); }}>{liked ? 'Unlike pin' : 'Like pin'}</button>
            <button onClick={share}>Copy link</button>
            <button onClick={() => { setMenu(false); navigate({ name: 'search', q: pin.category }); }}>More like this</button>
          </div>
        )}
      </div>

      <div className="pin-info">
        <h3 className="pin-title">{pin.title}</h3>
        <div className="pin-meta">
          <span className="mini-avatar" style={{ background: ['#e60023','#7c5cff','#0f9d7a','#f59e0b','#3b82f6'][pin.title.length % 5] }}>{pin.author[0]}</span>
          <span className="pin-author">{pin.author}</span>
          <span className="pin-saves">{pin.saves + (saved ? 1 : 0)} saves</span>
        </div>
        {saved && currentBoard && <div className="pin-saved-board"><Bookmark size={12} fill="currentColor" /> {currentBoard.name}</div>}
      </div>
    </article>
  );
}
