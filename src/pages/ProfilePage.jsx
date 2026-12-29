import React, { useMemo, useState } from 'react';
import { Plus, Share2, Settings, Lock, Globe, Bookmark, Heart, Grid3X3, ChevronLeft, Trash2 } from 'lucide-react';
import { useStore } from '../state/store.jsx';
import MasonryGrid from '../components/MasonryGrid.jsx';
import BoardModal from '../components/BoardModal.jsx';

export default function ProfilePage({ variant, boardId, onOpen, navigate }) {
  const { state, allPins, deleteBoard, toast, updateUser } = useStore();
  const [tab, setTab] = useState(variant === 'saved' ? 'Boards' : 'Created');
  const [showBoardModal, setShowBoardModal] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(state.user.name);
  const [editBio, setEditBio] = useState(state.user.bio);

  const board = variant === 'board' ? state.boards.find(b => b.id === boardId) : null;
  const savedPins = useMemo(() => Object.keys(state.saved).map(id => allPins.find(p => p.id === id)).filter(Boolean), [state.saved, allPins]);
  const likedPins = useMemo(() => state.liked.map(id => allPins.find(p => p.id === id)).filter(Boolean), [state.liked, allPins]);
  const createdPins = state.createdPins;
  const boardPins = board ? savedPins.filter(p => state.saved[p.id] === board.id) : [];

  if (variant === 'board') {
    const covers = boardPins.slice(0, 4);
    return (
      <div className="page profile-page board-detail">
        <button className="back-link" onClick={() => navigate({ name: 'saved' })}><ChevronLeft size={18} /> Back to boards</button>
        <div className="board-hero">
          <div className="board-cover-large">
            {covers.length ? covers.map((p, i) => <img key={p.id} src={p.image} alt="" style={{ objectPosition: ['left','right','left','right'][i] }} />) : <div className="empty-cover"><Bookmark size={40} /></div>}
          </div>
          <div className="board-hero-info">
            <div className="board-title-row"><h1>{board?.name || 'Board not found'}</h1><button className="icon-btn" onClick={() => toast('Board link copied')}><Share2 size={20} /></button></div>
            <p className="muted">{board?.description || 'A collection of ideas'}</p>
            <div className="board-meta"><span>{board?.private ? <><Lock size={14} /> Private</> : <><Globe size={14} /> Public</>}</span> · <span>{boardPins.length} Pins</span> · <span>by {state.user.name}</span></div>
            <div className="board-actions"><button className="btn btn-gray" onClick={() => setShowBoardModal(true)}>Edit board</button><button className="btn btn-gray danger" onClick={() => { deleteBoard(board.id); navigate({ name: 'saved' }); }}><Trash2 size={16} /> Delete</button></div>
          </div>
        </div>
        {boardPins.length ? <MasonryGrid pins={boardPins} onOpen={onOpen} navigate={navigate} /> :
          <div className="empty-state"><span className="empty-icon"><Bookmark size={32} /></span><h2>Nothing saved here yet</h2><p>Hover any Pin and hit Save to add it to this board.</p><button className="btn btn-red" onClick={() => navigate({ name: 'home' })}>Explore ideas</button></div>}
        {showBoardModal && <BoardModal onClose={() => setShowBoardModal(false)} />}
      </div>
    );
  }

  const showGrid = variant === 'saved' ? 'Boards' : tab;

  return (
    <div className="page profile-page">
      <div className="profile-banner" />
      <div className="profile-head">
        <div className="profile-avatar" onClick={() => setEditing(true)}>{state.user.name[0].toUpperCase()}</div>
        <div className="profile-actions">
          <button className="icon-btn" onClick={() => toast('Profile link copied')} aria-label="Share profile"><Share2 size={20} /></button>
          <button className="round-btn" onClick={() => navigate({ name: 'settings' })} aria-label="Settings"><Settings size={20} /></button>
        </div>
      </div>
      <h1 className="profile-name">{state.user.name}</h1>
      <p className="profile-handle">@{state.user.handle}</p>
      <p className="profile-bio">{state.user.bio}</p>
      <div className="profile-stats"><span><b>{state.user.following}</b> following</span><span><b>{state.user.followers.toLocaleString()}</b> followers</span></div>

      <div className="profile-tabs">
        <button className={showGrid === 'Created' ? 'active' : ''} onClick={() => setTab('Created')}><Grid3X3 size={16} /> Created</button>
        <button className={showGrid === 'Saved' ? 'active' : ''} onClick={() => setTab('Saved')}><Bookmark size={16} /> Saved</button>
        <button className={showGrid === 'Boards' ? 'active' : ''} onClick={() => setTab('Boards')}><Bookmark size={16} /> Boards</button>
        <button className={showGrid === 'Likes' ? 'active' : ''} onClick={() => setTab('Likes')}><Heart size={16} /> Likes</button>
      </div>

      {showGrid === 'Boards' && (
        <>
          <div className="boards-head"><h2>Your boards</h2><button className="btn btn-red" onClick={() => setShowBoardModal(true)}><Plus size={17} /> Create board</button></div>
          <div className="boards-grid">
            {state.boards.map(board => {
              const covers = Object.keys(state.saved).filter(id => state.saved[id] === board.id).map(id => allPins.find(p => p.id === id)).filter(Boolean).slice(0, 4);
              return <button key={board.id} className="board-card" onClick={() => navigate({ name: 'board', id: board.id })}>
                <div className="board-collage">
                  {covers.length ? covers.map((p, i) => <img key={p.id} src={p.image} alt="" />) : <div className="single-placeholder"><Bookmark size={30} /></div>}
                </div>
                <div className="board-card-info"><b>{board.name}</b><small>{covers.length} Pins{board.private ? ' · Private' : ''}</small></div>
              </button>;
            })}
            <button className="board-card create-board-card" onClick={() => setShowBoardModal(true)}><div className="create-board-circle"><Plus size={28} /></div><b>Create board</b></button>
          </div>
        </>
      )}

      {showGrid === 'Created' && (createdPins.length ? <MasonryGrid pins={createdPins} onOpen={onOpen} navigate={navigate} /> :
        <div className="empty-state"><span className="empty-icon"><Plus size={32} /></span><h2>No Pins created yet</h2><p>Upload an image and share your first idea with PinVeen.</p><button className="btn btn-red" onClick={() => navigate({ name: 'create' })}>Create your first Pin</button></div>)}
      {showGrid === 'Saved' && (savedPins.length ? <MasonryGrid pins={savedPins} onOpen={onOpen} navigate={navigate} /> :
        <div className="empty-state"><span className="empty-icon"><Bookmark size={32} /></span><h2>Your saved Pins live here</h2><button className="btn btn-red" onClick={() => navigate({ name: 'home' })}>Find ideas to save</button></div>)}
      {showGrid === 'Likes' && (likedPins.length ? <MasonryGrid pins={likedPins} onOpen={onOpen} navigate={navigate} /> :
        <div className="empty-state"><span className="empty-icon"><Heart size={32} /></span><h2>No likes yet</h2><p>Tap the heart on any Pin you love.</p><button className="btn btn-red" onClick={() => navigate({ name: 'home' })}>Browse Pins</button></div>)}

      {showBoardModal && <BoardModal onClose={() => setShowBoardModal(false)} />}
      {editing && (
        <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setEditing(false); }}>
          <div className="board-modal">
            <div className="board-modal-head"><h2>Edit profile</h2><button className="round-btn" onClick={() => setEditing(false)}><Settings size={18} /></button></div>
            <form onSubmit={e => { e.preventDefault(); updateUser({ name: editName.trim() || state.user.name, bio: editBio }); setEditing(false); }}>
              <label>Name<input value={editName} onChange={e => setEditName(e.target.value)} /></label>
              <label>Bio<textarea value={editBio} onChange={e => setEditBio(e.target.value)} rows={3} /></label>
              <div className="board-modal-actions"><button type="button" className="btn btn-gray" onClick={() => setEditing(false)}>Cancel</button><button type="submit" className="btn btn-red">Save changes</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}