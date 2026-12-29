import React from 'react';
import { ArrowDown, Sparkles, Search, Users, Camera } from 'lucide-react';
import { useStore } from '../state/store.jsx';

export default function LandingPage({ onAuth, navigate }) {
  const { allPins } = useStore();
  const pick = (indices) => indices.map(i => allPins[i % allPins.length]).filter(Boolean);
  const hero = pick([10, 22, 30, 41, 52, 66]);
  return (
    <div className="landing">
      <section className="landing-hero">
        <div className="landing-copy">
          <h1>Create the life you love on PinVeen</h1>
          <div className="landing-cta">
            <button className="btn btn-red lg" onClick={() => onAuth('signup')}>Join PinVeen for free</button>
            <button className="btn btn-gray lg" onClick={() => onAuth('login')}>I already have an account</button>
          </div>
          <button className="landing-demo" onClick={() => { navigate({ name: 'home' }); }}>✦ Or explore the demo feed instantly</button>
        </div>
        <div className="landing-collage">
          {hero.slice(0, 6).map((p, i) => <div key={p.id} className={'collage-tile tile-' + i}><img src={p.image} alt="" /></div>)}
        </div>
      </section>

      <section className="landing-trends">
        <h2>Meet the ideas everyone is loving this year</h2>
        <p>PinVeen Predicts is your look into the trends to try IRL.</p>
        <button className="btn btn-white" onClick={() => navigate({ name: 'explore' })}>See what's new</button>
        <div className="trends-strip">{pick([18, 27, 34, 45, 51, 60]).map(p => <img key={p.id} src={p.image} alt="" />)}</div>
      </section>

      <section className="landing-feature">
        <div className="feature-copy"><span className="feature-icon"><Search size={22} /></span><h2>Search by vibe, not just words</h2><p>Discover visual ideas that match your mood, your style and your next project.</p></div>
        <div className="feature-imgs">{pick([2, 25, 48]).map(p => <img key={p.id} src={p.image} alt="" />)}</div>
      </section>
      <section className="landing-feature reverse">
        <div className="feature-imgs">{pick([15, 33, 55]).map(p => <img key={p.id} src={p.image} alt="" />)}</div>
        <div className="feature-copy"><span className="feature-icon"><Users size={22} /></span><h2>Collaborate with group boards</h2><p>Bring friends together and plan the little things that matter most.</p></div>
      </section>
      <section className="landing-feature">
        <div className="feature-copy"><span className="feature-icon"><Camera size={22} /></span><h2>Save anything that sparks joy</h2><p>Organize your inspiration into boards you can return to anytime.</p></div>
        <div className="feature-imgs">{pick([7, 38, 62]).map(p => <img key={p.id} src={p.image} alt="" />)}</div>
      </section>

      <section className="landing-join">
        <h2>Sign up to get your ideas</h2>
        <button className="btn btn-red lg" onClick={() => onAuth('signup')}>Join PinVeen for free</button>
      </section>

      <footer className="landing-footer">
        <div className="footer-links">
          <div><h4>Get the app</h4><button>iOS</button><button>Android</button></div>
          <div><h4>Quick links</h4><button onClick={() => navigate({ name: 'explore' })}>Explore</button><button onClick={() => navigate({ name: 'home' })}>Home feed</button><button onClick={() => onAuth('about')}>Help Center</button></div>
          <div><h4>Policies</h4><button>Terms of service</button><button>Privacy policy</button><button>Notice at collection</button></div>
        </div>
        <div className="footer-bottom"><span><Sparkles size={14} /> PinVeen</span> © 2026 PinVeen · A visual ideas experience</div>
      </footer>
    </div>
  );
}