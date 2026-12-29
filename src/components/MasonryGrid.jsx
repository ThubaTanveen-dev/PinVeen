import React, { useEffect, useMemo, useRef, useState } from 'react';
import PinCard from './PinCard.jsx';

function getColumnCount(width) {
  if (width < 560) return 2;
  if (width < 900) return 3;
  if (width < 1240) return 4;
  if (width < 1620) return 5;
  return 6;
}

export default function MasonryGrid({ pins, onOpen, navigate, loadMore, hasMore = false }) {
  const containerRef = useRef(null);
  const [cols, setCols] = useState(4);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setCols(getColumnCount(el.clientWidth));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const columns = useMemo(() => {
    const arr = Array.from({ length: cols }, () => ({ height: 0, items: [] }));
    for (const pin of pins) {
      const ratio = pin.width && pin.height ? pin.height / pin.width : 1.35;
      let min = 0;
      for (let i = 1; i < arr.length; i++) if (arr[i].height < arr[min].height) min = i;
      arr[min].items.push(pin);
      arr[min].height += Math.min(Math.max(ratio, 0.55), 2.6) + 0.42;
    }
    return arr;
  }, [pins, cols]);

  useEffect(() => {
    if (!loadMore || !hasMore) return;
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) loadMore();
    }, { rootMargin: '900px' });
    const sentinel = el.querySelector('.masonry-sentinel');
    if (sentinel) obs.observe(sentinel);
    return () => obs.disconnect();
  }, [loadMore, hasMore, pins.length, cols]);

  return (
    <div className="masonry" ref={containerRef}>
      {columns.map((col, i) => (
        <div className="masonry-col" key={i}>
          {col.items.map(pin => <PinCard key={pin.id} pin={pin} onOpen={onOpen} navigate={navigate} />)}
        </div>
      ))}
      <div className="masonry-sentinel" />
    </div>
  );
}
