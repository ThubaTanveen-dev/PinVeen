import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../state/store.jsx';
import MasonryGrid from '../components/MasonryGrid.jsx';
import { CATEGORIES } from '../data/pins.js';

export default function SearchResults({ query, onOpen, navigate }) {
  const { allPins } = useStore();
  const [filter, setFilter] = useState('All');
  const [visible, setVisible] = useState(48);

  const q = (query || '').trim().toLowerCase();
  const matches = useMemo(() => {
    let list = allPins.filter(p => {
      const hay = [p.title, p.description, p.category, p.author, ...(p.tags || [])].join(' ').toLowerCase();
      return !q || hay.includes(q) || q.split(/\s+/).some(word => word.length > 3 && hay.includes(word));
    });
    if (filter !== 'All') list = list.filter(p => p.category === filter);
    return list;
  }, [allPins, q, filter]);

  return (
    <div className="page search-page">
      <div className="search-header">
        <div><h1>{q ? `Results for "${query}"` : 'Discover ideas'}</h1><p className="muted">{matches.length} pins to explore</p></div>
        {q && <button className="btn btn-gray" onClick={() => navigate({ name: 'home' })}><X size={16} /> Clear search</button>}
      </div>
      <div className="chips-bar inline">
        <span className="filter-label"><SlidersHorizontal size={15} /> Filter</span>
        <div className="chips-track">
          {['All', ...CATEGORIES.slice(1)].map(c => <button key={c} className={'chip' + (filter === c ? ' active' : '')} onClick={() => { setFilter(c); setVisible(48); }}>{c}</button>)}
        </div>
      </div>
      {matches.length === 0 ? (
        <div className="empty-state"><span className="empty-icon"><Search size={34} /></span><h2>No pins found</h2><p>Try another keyword or browse a category.</p><button className="btn btn-red" onClick={() => { setFilter('All'); navigate({ name: 'explore' }); }}>Explore PinVeen</button></div>
      ) : (
        <MasonryGrid pins={matches.slice(0, visible)} onOpen={onOpen} navigate={navigate}
          hasMore={visible < matches.length} loadMore={() => setVisible(v => v + 36)} />
      )}
    </div>
  );
}