import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import Logo from '../common/Logo';

const Bar = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  height: var(--nav-height);
  background: rgba(13, 15, 18, 0.88);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
`;

const Inner = styled.div`
  max-width: var(--section-max-width);
  height: 100%;
  margin: 0 auto;
  padding: 0 var(--section-padding-x);
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const LogoButton = styled.a`
  display: flex;
  align-items: center;
  min-height: var(--tap);
  padding: 0 var(--space-1);
  margin-left: calc(-1 * var(--space-1));
`;

const Links = styled.nav`
  display: flex;
  gap: clamp(var(--space-4), 2.5vw, var(--space-6));
  font-size: var(--fs-sm);

  @media (max-width: 767px) { display: none; }

  a {
    display: inline-flex;
    align-items: center;
    min-height: var(--tap);
    color: var(--text-2);
    position: relative;

    .n { color: var(--muted); }

    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 8px;
      height: 2px;
      border-radius: 2px;
      background: var(--yellow);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.3s ease;
    }

    &:hover, &.active { color: var(--text); }
    &.active::after, &:hover::after { transform: scaleX(1); }
  }
`;

const Progress = styled(motion.div)`
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: var(--red);
  transform-origin: left;
`;

const MenuButton = styled.button`
  display: none;
  background: none;
  border: 1px solid var(--line);
  border-radius: var(--radius-md);
  color: var(--text);
  width: var(--tap);
  height: var(--tap);
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 1001;

  @media (max-width: 767px) { display: flex; }
  svg { width: 22px; height: 22px; }
`;

const Overlay = styled(motion.nav)`
  position: fixed;
  inset: var(--nav-height) 0 0 0;
  background: var(--bg);
  z-index: 998;
  display: flex;
  flex-direction: column;
  padding: var(--space-6) var(--gutter);
  overflow-y: auto;

  a {
    font-family: var(--font-heading);
    font-weight: 700;
    font-size: var(--fs-2xl);
    line-height: var(--lh-snug);
    padding: var(--space-4) 0;
    border-bottom: 1px solid var(--line);
    display: flex;
    gap: var(--space-4);
    align-items: baseline;

    .n { font-family: var(--font-mono); font-size: var(--fs-sm); color: var(--muted); }
    &.active { color: var(--yellow); }
  }
`;

const sections = [
  { id: 'about', name: 'about' },
  { id: 'experience', name: 'experience' },
  { id: 'projects', name: 'projects' },
  { id: 'contact', name: 'contact' },
];

const UniversalNavigation = () => {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    const els = ['home', ...sections.map((s) => s.id)]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const renderLinks = () => sections.map((s, i) => (
    <a
      key={s.id}
      href={`#${s.id}`}
      onClick={(e) => go(e, s.id)}
      className={active === s.id ? 'active' : ''}
      aria-current={active === s.id ? 'true' : undefined}
    >
      <span className="n">{String(i + 1).padStart(2, '0')}/</span>{s.name}
    </a>
  ));

  return (
    <>
      <Bar>
        <Inner>
          <LogoButton href="#home" onClick={(e) => go(e, 'home')} aria-label="Back to top">
            <Logo height={26} />
          </LogoButton>
          <Links aria-label="Sections">{renderLinks()}</Links>
          <MenuButton
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <FiX /> : <FiMenu />}
          </MenuButton>
        </Inner>
        <Progress style={{ scaleX: progress }} aria-hidden="true" />
      </Bar>
      <AnimatePresence>
        {open && (
          <Overlay
            aria-label="Menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            {renderLinks()}
          </Overlay>
        )}
      </AnimatePresence>
    </>
  );
};

export default UniversalNavigation;
