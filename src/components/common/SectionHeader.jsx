import PropTypes from 'prop-types';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Wrap = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px 24px;
  margin-bottom: clamp(32px, 5vw, 48px);

  .num {
    font-family: var(--font-heading);
    font-weight: 800;
    font-size: clamp(48px, 7vw, 72px);
    line-height: 1;
    color: ${p => p.$color};
  }

  h2 {
    font-family: var(--font-mono);
    font-size: 18px;
    font-weight: 700;
  }

  p {
    font-size: 14px;
    color: var(--muted);
  }

  .rule {
    flex: 1 1 80px;
    height: 1px;
    background: var(--line);
    transform-origin: left;
    align-self: center;
  }
`;

const SectionHeader = ({ number, title, subtitle, color = 'var(--red)' }) => (
  <Wrap $color={color}>
    <motion.span
      className="num"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {number}
    </motion.span>
    <h2>{title}</h2>
    {subtitle && <p>{'// '}{subtitle}</p>}
    <motion.span
      className="rule"
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    />
  </Wrap>
);

SectionHeader.propTypes = {
  number: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  color: PropTypes.string,
};

export default SectionHeader;
