import React, { useMemo, useState } from 'react';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { useStore } from '../state/store.jsx';
import MasonryGrid from '../components/MasonryGrid.jsx';

const HERO = [
  { title: 'Create your dream space', sub: 'Cozy corners & calm interiors', q: 'Home decor' },
  { title: 'Cook something wonderful', sub: 'Recipes for every mood', q: 'Food & drink' },
  { title: 'Style that feels like you', sub: 'Outfits & seasonal looks', q: 'Fashion' }
];

const EXPLORE_CATS = ['Home decor','Food & drink','Fashion','Beauty','Travel','Art','DIY & crafts','Quotes','Nature','Wedding','Architecture','Wellness'];

export default function ExplorePage({ onOpen, navigate }) {
  const { allPins } = useStore();
  const [visible, setVisible] = useState(48);

  const categoryCover = useMemo(() => {
    const map = {};
    for (const cat of EXPLORE_CATS) {
      const found = allPins.find(p => p.category === cat);
      map[cat] = found?.image || '/pins/pin-001.jpg';
    }
    return map;
  }, [allPins]);

  return (
    <div className="page explore-page">
      <h1 className="page-title">Explore the best of PinVeen</h1>
      <div className="hero-cards">
        {HERO.map((h, i) => <button key={h.title} className={'hero-card hero-' + i} onClick={() => navigate({ name: 'search', q: h.q })}>
          <img src={allPins.find(p => p.category === h.q)?.image || '/pins/pin-001.jpg'} alt="" />
          <span className="hero-scrim" />
          <span className="hero-text"><small>{h.sub}</small><b>{h.title}</b></span>
        </button>)}
      </div>

      <div className="section-head"><h2>Browse by category</h2><button className="link-btn" onClick={() => navigate({ name: 'search', q: 'ideas' })}>See all <ArrowRight size={15} /></button></div>
      <div className="category-grid">
        {EXPLORE_CATS.map(cat => <button key={cat} className="category-tile" onClick={() => navigate({ name: 'search', q: cat })}>
          <img src={categoryCover[cat]} alt={cat} />
          <span className="cat-scrim" />
          <span className="cat-label">{cat}</span>
        </button>)}
      </div>

      <div className="section-head"><h2><TrendingUp size={22} /> Trending ideas right now</h2></div>
      <div className="trending-row">
        {['Cozy home', 'Easy dinners', 'Autumn style', 'Vision board', 'Small spaces', 'Slow mornings', 'Color palettes'].map(t =>
          <button key={t} className="chip trending-chip" onClick={() => navigate({ name: 'search', q: t })}>{t}</button>
        )}
      </div>

      <div className="section-head"><h2>Fresh ideas for you</h2></div>
      <MasonryGrid pins={allPins.slice(0, visible)} onOpen={onOpen} navigate={navigate}
        hasMore={visible < allPins.length} loadMore={() => setVisible(v => v + 36)} />
    </div>
  );
}
