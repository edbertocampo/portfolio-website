import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FiDownload } from 'react-icons/fi';

const ROLES = ['Lecturer.', 'Web Developer.', 'VA Freelancer.'];
export const RESUME_URL = '/Ocampo Edbert Resume.pdf';

const Section = styled.section`
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 460px);
  gap: clamp(40px, 6vw, 80px);
  align-items: center;
  padding: calc(var(--nav-height) + 48px) 0 80px;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    min-height: auto;
    padding-top: calc(var(--nav-height) + 40px);
  }
`;

const Copy = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 24px;

  .hello { color: var(--yellow); font-size: 16px; }

  h1 {
    font-size: clamp(80px, 14vw, 144px);
    font-weight: 800;
    line-height: 0.9;
    letter-spacing: -0.04em;
    span { color: var(--red); }
  }

  .role {
    font-family: var(--font-heading);
    font-weight: 700;
    font-size: clamp(30px, 4.5vw, 48px);
    line-height: 1.1;
    color: var(--muted);
    min-height: 1.1em;
    strong { color: var(--text); font-weight: 700; }
  }

  .cursor {
    display: inline-block;
    width: 0.45em;
    height: 0.9em;
    margin-left: 4px;
    vertical-align: -0.08em;
    background: var(--yellow);
    animation: blink 1s steps(1) infinite;
  }

  @keyframes blink { 50% { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .cursor { animation: none; } }

  .note { font-size: 13px; color: var(--muted); }

  .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }
`;

export const Button = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 24px;
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: ${p => (p.$primary ? 700 : 500)};
  border: 1px solid var(--text);
  background: ${p => (p.$primary ? 'var(--text)' : 'transparent')};
  color: ${p => (p.$primary ? 'var(--bg)' : 'var(--text)')};
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;

  &:hover {
    color: ${p => (p.$primary ? 'var(--bg)' : 'var(--yellow)')};
    background: ${p => (p.$primary ? 'var(--yellow)' : 'transparent')};
    border-color: ${p => (p.$primary ? 'var(--yellow)' : 'var(--yellow)')};
    transform: translateY(-2px);
  }
`;

const Figure = styled(motion.figure)`
  position: relative;
  width: 100%;
  max-width: 460px;
  aspect-ratio: 1;
  margin: 28px 44px 44px 0;

  figcaption, .dim {
    position: absolute;
    top: -26px;
    font-size: 12px;
    color: var(--muted);
  }
  figcaption { left: 0; }
  .dim { right: 0; }

  .block {
    position: absolute;
    inset: 0;
    background: var(--red);
  }

  img {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border: 1px solid var(--text);
  }
`;

const useTypewriter = (start) => {
  const reduce = useReducedMotion();
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!start) return undefined;
    const word = ROLES[index % ROLES.length];
    if (reduce) {
      setText(word);
      const t = setTimeout(() => setIndex(i => i + 1), 2600);
      return () => clearTimeout(t);
    }
    let delay = deleting ? 60 : 110;
    if (!deleting && text === word) delay = 1800;
    if (deleting && text === '') delay = 300;
    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') { setDeleting(false); setIndex(i => i + 1); }
      else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [start, text, index, deleting, reduce]);

  return text;
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const rise = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const Hero = ({ startTyping = true }) => {
  const role = useTypewriter(startTyping);
  const { scrollY } = useScroll();
  // The red block slides further out from behind the photo as the visitor scrolls away.
  const offset = useTransform(scrollY, [0, 600], [24, 40]);
  const photoY = useTransform(scrollY, [0, 600], [0, -40]);

  return (
    <Section id="home">
      <Copy variants={stagger} initial="hidden" animate={startTyping ? 'show' : 'hidden'}>
        <motion.p className="hello" variants={rise}>Hi, my name is</motion.p>
        <motion.h1 variants={rise}>Edbert<span>.</span></motion.h1>
        <motion.p className="role" variants={rise} aria-live="polite">
          I&apos;m a <strong>{role}</strong><span className="cursor" aria-hidden="true" />
        </motion.p>
        <motion.div className="actions" variants={rise}>
          <Button $primary href="#projects">./view-projects</Button>
          <Button href={RESUME_URL} download>Download Resume <FiDownload aria-hidden="true" /></Button>
        </motion.div>
      </Copy>

      <Figure
        initial={{ opacity: 0, scale: 0.96 }}
        animate={startTyping ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <figcaption>fig.01 — portrait.jpg</figcaption>
        <motion.div
          className="block"
          aria-hidden="true"
          initial={{ x: 0, y: 0 }}
          style={{ x: offset, y: offset }}
        />
        <motion.img
          src="/edbert.jpg"
          alt="Portrait of Edbert Ocampo in a barong, sitting outdoors"
          width="460"
          height="460"
          style={{ y: photoY }}
        />
        <span className="dim" aria-hidden="true">460 × 460</span>
      </Figure>
    </Section>
  );
};

Hero.propTypes = {
  startTyping: PropTypes.bool,
};

export default Hero;
