import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { motion, useReducedMotion } from 'framer-motion';
import Logo from '../common/Logo';

const Screen = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 9999;
  pointer-events: none;
`;

// Three Bauhaus-coloured panels sweep up after the dark curtain, one after another.
const Panel = styled(motion.div)`
  position: absolute;
  inset: 0;
  background: ${p => p.$color};
`;

const Curtain = styled(motion.div)`
  position: absolute;
  inset: 0;
  background: var(--bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-7);
  padding: var(--gutter);
  pointer-events: auto;

  .mark { height: clamp(64px, 12vw, 96px); }
`;

const Terminal = styled(motion.div)`
  width: min(320px, 100%);
  font-family: var(--font-mono);
  font-size: var(--fs-xs);
  color: var(--muted);

  .line { display: flex; justify-content: space-between; gap: var(--space-3); margin-bottom: var(--space-3); }
  .prompt { color: var(--yellow); }
  .bar { height: 2px; border-radius: 2px; background: var(--line); overflow: hidden; }
  .fill { height: 100%; background: var(--text); transform-origin: left; }
`;

const DURATION = 1.9; // seconds the mark stays on screen

const SplashScreen = ({ finishLoading }) => {
  const reduce = useReducedMotion();
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const total = reduce ? 400 : DURATION * 1000;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / total);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else finishLoading();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [finishLoading, reduce]);

  const sweep = (i) => ({
    initial: { y: '0%' },
    exit: { y: '-100%', transition: { duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.08 * i, ease: [0.76, 0, 0.24, 1] } },
  });

  return (
    <Screen initial="initial" exit="exit" aria-hidden="true">
      <Panel $color="var(--yellow)" variants={sweep(3)} />
      <Panel $color="var(--blue)" variants={sweep(2)} />
      <Panel $color="var(--red)" variants={sweep(1)} />
      <Curtain variants={sweep(0)}>
        <div className="mark"><Logo height="100%" animate={!reduce} /></div>
        <Terminal
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduce ? 0 : 0.5 }}
        >
          <div className="line">
            <span><span className="prompt">~/edbert $</span> load portfolio</span>
            <span>{pct}%</span>
          </div>
          <div className="bar">
            <div className="fill" style={{ transform: `scaleX(${pct / 100})` }} />
          </div>
        </Terminal>
      </Curtain>
    </Screen>
  );
};

SplashScreen.propTypes = {
  finishLoading: PropTypes.func.isRequired,
};

export default SplashScreen;
