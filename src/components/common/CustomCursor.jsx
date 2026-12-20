import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

const INTERACTIVE = 'a, button, [role="button"], label, summary';
const TEXT_INPUT = 'input, textarea, select, [contenteditable="true"]';

const Layer = styled.div`
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 10000;
  mix-blend-mode: difference; /* keeps the cursor visible over light and yellow surfaces */
`;

const Dot = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  background: var(--red);
  border-radius: 1px;
`;

const Ring = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  width: 36px;
  height: 36px;
  margin: -18px 0 0 -18px;
  border: 1px solid var(--text);
  border-radius: var(--radius-sm);
`;

const ringStates = {
  idle: { scale: 1, rotate: 0, borderColor: 'rgba(232, 230, 225, 0.6)', backgroundColor: 'rgba(245, 194, 66, 0)', borderRadius: 4 },
  hover: { scale: 1.5, rotate: 45, borderColor: 'rgba(245, 194, 66, 1)', backgroundColor: 'rgba(245, 194, 66, 0.12)', borderRadius: 6 },
  press: { scale: 0.8, rotate: 45, borderColor: 'rgba(245, 194, 66, 1)', backgroundColor: 'rgba(245, 194, 66, 0.25)', borderRadius: 6 },
};

// Only for a precise pointer (mouse/trackpad) and when motion is allowed.
const useEnabled = () => {
  const reduce = useReducedMotion();
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return fine && !reduce;
};

const CustomCursor = () => {
  const enabled = useEnabled();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 400, damping: 32, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 400, damping: 32, mass: 0.6 });
  const [state, setState] = useState('idle');
  const [visible, setVisible] = useState(false);
  const [overText, setOverText] = useState(false);

  useEffect(() => {
    if (!enabled) return undefined;
    const root = document.documentElement;
    root.classList.add('custom-cursor');

    let pressed = false;
    let hovering = false;
    const sync = () => setState(pressed ? 'press' : hovering ? 'hover' : 'idle');

    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target instanceof Element ? e.target : null;
      setOverText(!!t?.closest(TEXT_INPUT));
      const next = !!t?.closest(INTERACTIVE);
      if (next !== hovering) { hovering = next; sync(); }
    };
    const onDown = () => { pressed = true; sync(); };
    const onUp = () => { pressed = false; sync(); };
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.addEventListener('pointerleave', onLeave);
    return () => {
      root.classList.remove('custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const shown = visible && !overText;

  return (
    <Layer aria-hidden="true">
      <Ring
        style={{ x: ringX, y: ringY }}
        variants={ringStates}
        animate={state}
        initial={false}
        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        hidden={!shown}
      />
      <Dot
        style={{ x, y }}
        animate={{ scale: state === 'idle' ? 1 : 0, opacity: shown ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </Layer>
  );
};

export default CustomCursor;
