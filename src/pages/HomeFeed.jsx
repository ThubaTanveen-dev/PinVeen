import React, { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/pins.js';
import MasonryGrid from '../components/MasonryGrid.jsx';
import { useStore } from '../state/store.jsx';

const FEED_CHIPS = ['For you', 'All', 'Home decor', 'Food & drink', 'Fashion', 'Beauty', 'Travel', 'Art', 'DIY & crafts', 'Quotes', 'Nature', 'Wedding', 'Architecture', 'Wellness'];

export default function HomeFeed({ onOpen, navigate }) {
  const { allPins } = useStore();
  const [active, setActive] = useState('For you');
  const [visible, setVisible] = useState(48);

  const pins = useMemo(() => {
    if (active === 'All' || active === 'For you') return allPins;
    return allPins.filter(p => p.category === active);
  }, [active, allPins]);

  const shown = pins.slice(0, visible);

  return (
    <div className="page home-page">
      <div className="chips-bar">
        <div className="chips-track">
          {FEED_CHIPS.map(chip => <button key={chip} className={'chip' + (active === chip ? ' active' : '')} onClick={() => { setActive(chip); setVisible(48); }}>{chip}</button>)}
        </div>
      </div>

      {active === 'For you' && <div className="feed-greeting"><Sparkles size={16} /> Ideas picked for you — save what you love to your boards</div>}

      <MasonryGrid pins={shown} onOpen={onOpen} navigate={navigate}
        hasMore={visible < pins.length}
        loadMore={() => setVisible(v => Math.min(pins.length, v + 36))} />
    </div>
  );
}
