import React, { useEffect, useRef, useState } from 'react';
import { X, Upload, Link as LinkIcon, Image as ImageIcon, Check, Plus, Sparkles } from 'lucide-react';
import { useStore } from '../state/store.jsx';
import { CATEGORIES } from '../data/pins.js';

export default function CreatePinModal({ onClose, onCreated }) {
  const { state, allPins, createPin, createBoard, toast } = useStore();
  const [step, setStep] = useState('media');
  const [image, setImage] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Home decor');
  const [boardId, setBoardId] = useState(state.boards[0]?.id || '');
  const [link, setLink] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const fileRef = useRef(null);

  useEffect(() => {
    const key = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', key);
    document.body.classList.add('modal-open');
    return () => { document.removeEventListener('keydown', key); document.body.classList.remove('modal-open'); };
  }, [onClose]);

  const onFile = (file) => {
    if (!file || !file.type.startsWith('image/')) { toast('Please choose an image file'); return; }
    const reader = new FileReader();
    reader.onload = () => { setImage(reader.result); setStep('details'); };
    reader.readAsDataURL(file);
  };

  const publish = (e) => {
    e.preventDefault();
    if (!image || !title.trim()) { toast('Add an image and a title'); return; }
    const board = state.boards.find(b => b.id === boardId);
    const pin = createPin({
      image, width: 736, height: 980, title: title.trim(), description: description.trim() || 'An idea saved on PinVeen.',
      category, tags: [category.toLowerCase(), 'new idea'], boardName: board?.name || 'Ideas', link: link || 'https://pinveen.com', domain: 'pinveen.com'
    });
    onCreated?.(pin);
    onClose();
  };

  const samples = allPins.slice(0, 8);

  return (
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="create-modal" role="dialog" aria-modal="true" aria-label="Create a Pin">
        <div className="create-head">
          <div className="create-steps"><span className={step === 'media' ? 'on' : 'done'}>1. Choose image</span><span className="step-line" /><span className={step === 'details' ? 'on' : ''}>2. Add details</span></div>
          <button className="round-btn" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>

        {step === 'media' ? (
          <div className="create-body">
            <h2>Create a Pin</h2>
            <p className="muted">Upload an image, paste a link, or pick a photo from your inspiration.</p>
            <div className="upload-zone" onClick={() => fileRef.current?.click()}
              onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); onFile(e.dataTransfer.files[0]); }}>
              <span className="upload-icon"><Upload size={28} /></span>
              <b>Drag and drop an image here</b>
              <span className="muted">or click to browse · PNG, JPG, WEBP</span>
              <input ref={fileRef} type="file" accept="image/*" hidden onChange={e => onFile(e.target.files[0])} />
            </div>
            <div className="url-row">
              <LinkIcon size={18} />
              <input value={urlInput} onChange={e => setUrlInput(e.target.value)} placeholder="Or paste an image URL" />
              <button className="btn btn-dark" disabled={!urlInput.trim()} onClick={() => { setImage(urlInput.trim()); setStep('details'); }}>Use URL</button>
            </div>
            <div className="sample-heading"><Sparkles size={16} /> Or choose from your recent inspiration</div>
            <div className="sample-grid">
              {samples.map(p => <button key={p.id} onClick={() => { setImage(p.image); setStep('details'); }}><img src={p.image} alt="" /></button>)}
            </div>
          </div>
        ) : (
          <form className="create-body create-form" onSubmit={publish}>
            <div className="create-preview"><img src={image} alt="Selected pin" /><button type="button" className="change-img" onClick={() => setStep('media')}>Change</button></div>
            <div className="create-fields">
              <label>Title <span className="req">*</span>
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Give your Pin a title" maxLength={100} required />
              </label>
              <label>Description
                <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Tell everyone what your Pin is about" rows={3} />
              </label>
              <div className="field-row">
                <label>Board
                  <select value={boardId} onChange={e => setBoardId(e.target.value)}>
                    {state.boards.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select>
                </label>
                <button type="button" className="btn btn-gray new-board-btn" onClick={() => { const id = createBoard('New board ' + (state.boards.length + 1), '', false); setBoardId(id); }}><Plus size={16} /> New board</button>
              </div>
              <label>Category
                <select value={category} onChange={e => setCategory(e.target.value)}>
                  {CATEGORIES.filter(c => c !== 'All' && c !== 'For you').map(c => <option key={c}>{c}</option>)}
                </select>
              </label>
              <label>Destination link
                <input value={link} onChange={e => setLink(e.target.value)} placeholder="https://example.com" />
              </label>
              <div className="create-submit"><button type="button" className="btn btn-gray" onClick={() => setStep('media')}>Back</button><button type="submit" className="btn btn-red"><Check size={16} /> Publish Pin</button></div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
