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
  padding: 8px 0;
`;

const Links = styled.nav`
  display: flex;
  gap: clamp(20px, 3vw, 36px);
  font-size: 14px;

  @media (max-width: 768px) { display: none; }

  a {
    color: var(--text-2);
    padding: 8px 0;
    position: relative;

    .n { color: var(--muted); }

    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 2px;
      height: 2px;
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
  color: var(--text);
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 1001;

  @media (max-width: 768px) { display: flex; }
  svg { width: 22px; height: 22px; }
`;

const Overlay = styled(motion.nav)`
  position: fixed;
  inset: var(--nav-height) 0 0 0;
  background: var(--bg);
  z-index: 998;
  display: flex;
  flex-direction: column;
  padding: 40px var(--section-padding-x);
  gap: 8px;

  a {
    font-family: var(--font-heading);
    font-weight: 700;
    font-size: 40px;
    padding: 12px 0;
    border-bottom: 1px solid var(--line);
    display: flex;
    gap: 16px;
    align-items: baseline;

    .n { font-family: var(--font-mono); font-size: 14px; color: var(--muted); }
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
