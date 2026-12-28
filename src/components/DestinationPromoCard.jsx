import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './DestinationPromoCard.css';

/**
 * Sticky, conversion-focused card with three auto-rotating photos.
 * Ported from the supplied Qatar visa promo design (same rotation
 * logic and layered-card concept), re-themed to the Aventra
 * navy/gold design system and made reusable across every
 * tourist-visa country page.
 */
export default function DestinationPromoCard({
  images,
  heading,
  note,
  ctaText = 'Chat With a Visa Consultant',
  ctaTo = '/contact-us',
}) {
  const [positions, setPositions] = useState([1, 2, 3]);
  const intervalRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const rotate = () => {
      setPositions(prev => prev.map(p => (p === 3 ? 1 : p + 1)));
    };

    const start = () => {
      intervalRef.current = setInterval(rotate, 2200);
    };
    const stop = () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };

    start();
    const onVisibility = () => {
      stop();
      if (!document.hidden) start();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div className="promo-card-wrap">
      <div className="promo-card">
        <div className="promo-card__stage">
          {images.slice(0, 3).map((src, i) => (
            <div key={i} className={`promo-card__img promo-card__img--pos-${positions[i]}`}>
              <img src={src} alt="" />
            </div>
          ))}
        </div>

        <h4>{heading}</h4>
        {note && <p className="promo-card__note">{note}</p>}

        <Link to={ctaTo} className="promo-card__btn">{ctaText}</Link>
      </div>
    </div>
  );
}
