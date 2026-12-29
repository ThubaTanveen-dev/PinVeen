import React, { useEffect, useState } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';
import { PinVeenMark } from './Logo.jsx';
import { useStore } from '../state/store.jsx';

export default function AuthModal({ mode, onClose }) {
  const { login, toast } = useStore();
  const [isSignup, setIsSignup] = useState(mode === 'signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const key = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', key);
    document.body.classList.add('modal-open');
    return () => { document.removeEventListener('keydown', key); document.body.classList.remove('modal-open'); };
  }, [onClose]);

  const submit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) { setError('Enter a valid email address'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    login(email);
    onClose();
  };

  const demo = () => { login('ava@pinveen.com'); onClose(); };

  return (
    <div className="modal-backdrop auth-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="auth-modal" role="dialog" aria-modal="true">
        <button className="round-btn auth-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <div className="auth-logo-box"><PinVeenMark size={40} /></div>
        <h1>Welcome to PinVeen</h1>
        <p className="auth-sub">{isSignup ? 'Join for free to discover ideas made for you' : 'Log in to discover more ideas just for you'}</p>
        <form onSubmit={submit}>
          <label className="auth-field">
            <span>Email</span>
            <input type="email" value={email} onChange={e => { setEmail(e.target.value); setError(''); }} placeholder="Enter your email" autoFocus />
          </label>
          <label className="auth-field">
            <span>Password</span>
            <div className="pw-wrap">
              <input type={showPw ? 'text' : 'password'} value={password} onChange={e => { setPassword(e.target.value); setError(''); }} placeholder={isSignup ? 'Create a password' : 'Enter your password'} />
              <button type="button" onClick={() => setShowPw(v => !v)} aria-label="Toggle password">{showPw ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
          </label>
          {error && <div className="auth-error">{error}</div>}
          {!isSignup && <button type="button" className="forgot-link" onClick={() => toast('Password reset link sent (demo)')}>Forgot password?</button>}
          <button type="submit" className="btn btn-red auth-submit">{isSignup ? 'Continue' : 'Log in'}</button>
        </form>
        <div className="auth-or">OR</div>
        <button className="btn btn-outline auth-social" onClick={demo}><span className="google-g">G</span> Continue with Google</button>
        <button className="btn btn-outline auth-social" onClick={demo}><span className="demo-qr">✦</span> Continue with demo account</button>
        <div className="auth-switch">New to PinVeen? <button onClick={() => setIsSignup(v => !v)}>{isSignup ? 'Log in' : 'Join for free'}</button></div>
        <p className="auth-terms">By continuing, you agree to PinVeen's <u>Terms of Service</u> and acknowledge you've read our <u>Privacy Policy</u>.</p>
      </div>
    </div>
  );
}
