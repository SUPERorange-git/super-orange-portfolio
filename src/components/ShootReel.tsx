import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';

type Film = { title: string; category: string; poster: string; src: string };
export default function ShootReel({ items, onPlay }: { items: Film[]; onPlay: (film: Film) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState({ first: 1, last: 1, atEnd: false });
  useEffect(() => {
    const node = rail.current!;
    const measure = () => {
      const bounds = node.getBoundingClientRect();
      const visible = Array.from(node.children).flatMap((card, i) => {
        const rect = card.getBoundingClientRect();
        return rect.right > bounds.left + rect.width / 2 && rect.left < bounds.right - rect.width / 2 ? [i + 1] : [];
      });
      setRange({ first: visible[0] ?? 1, last: visible.at(-1) ?? 1, atEnd: node.scrollLeft + node.clientWidth >= node.scrollWidth - 2 });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    node.addEventListener('scroll', measure, { passive: true });
    return () => { observer.disconnect(); node.removeEventListener('scroll', measure); };
  }, []);
  function step(direction: number) {
    const node = rail.current!;
    const cards = Array.from(node.children) as HTMLElement[];
    const targets = cards.map(card => card.offsetLeft - cards[0].offsetLeft);
    const target = direction > 0 ? targets.find(x => x > node.scrollLeft + 3) : targets.reverse().find(x => x < node.scrollLeft - 3);
    node.scrollTo({ left: target ?? (direction > 0 ? node.scrollWidth : 0), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  return <div className="shoot-reel">
    <div className="reel-controls"><span>浏览作品 <b>{range.first === range.last ? range.first : `${range.first}–${range.last}`}</b> / {items.length}</span><div>
      <button aria-label="向前浏览作品" disabled={range.first === 1} onClick={() => step(-1)}><ArrowLeft size={18}/></button>
      <button aria-label="向后浏览作品" disabled={range.atEnd} onClick={() => step(1)}><ArrowRight size={18}/></button>
    </div></div>
    <div ref={rail} className="reel-track" role="region" aria-label="拍摄作品片单" tabIndex={0} onKeyDown={e => {
      if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){e.preventDefault();step(e.key === 'ArrowRight' ? 1 : -1);}
    }}>
      {items.map(film => <button className="reel-film" key={film.src} aria-label={'播放'+film.title} onClick={() => onPlay(film)}>
        <span className="reel-cover"><img src={film.poster} alt="" loading="lazy"/><span className="reel-play"><Play size={16} fill="currentColor"/></span></span>
        <span className="reel-name">{film.title}<small>{film.category}</small></span>
      </button>)}
    </div>
  </div>;
}
