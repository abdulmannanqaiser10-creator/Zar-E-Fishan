import { useCallback, useId, useRef, useState } from 'react';
import './BeforeAfterSlider.css';

/**
 * Accessible before/after comparison slider (mouse, touch, keyboard).
 */
const BeforeAfterSlider = ({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Before',
  afterAlt = 'After',
  illustrative = false,
}) => {
  const [position, setPosition] = useState(50);
  const trackRef = useRef(null);
  const dragging = useRef(false);
  const labelId = useId();

  const updateFromClientX = useCallback((clientX) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 3));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 3));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div className="ba-slider">
      <div
        ref={trackRef}
        className="ba-slider__track"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <img className="ba-slider__img ba-slider__img--after" src={afterSrc} alt={afterAlt} draggable={false} />
        <div
          className="ba-slider__before-clip"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img className="ba-slider__img ba-slider__img--before" src={beforeSrc} alt={beforeAlt} draggable={false} />
        </div>

        <div className="ba-slider__handle" style={{ left: `${position}%` }} aria-hidden="true">
          <span className="ba-slider__handle-line" />
          <span className="ba-slider__handle-knob" />
        </div>

        <span className="ba-slider__badge ba-slider__badge--before">Before</span>
        <span className="ba-slider__badge ba-slider__badge--after">After</span>
      </div>

      <label className="ba-slider__label" id={labelId} htmlFor={`${labelId}-range`}>
        Compare before and after
      </label>
      <input
        id={`${labelId}-range`}
        className="ba-slider__range"
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        onKeyDown={onKeyDown}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-labelledby={labelId}
      />
      {illustrative && (
        <p className="ba-slider__note">Illustrative comparison for demonstration purposes.</p>
      )}
    </div>
  );
};

export default BeforeAfterSlider;
