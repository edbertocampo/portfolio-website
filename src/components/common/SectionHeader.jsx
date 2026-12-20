import PropTypes from 'prop-types';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Wrap = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
  margin-bottom: clamp(var(--space-6), 5vw, var(--space-7));

  .num {
    font-family: var(--font-heading);
    font-weight: 800;
    font-size: var(--fs-3xl);
    line-height: 1;
    color: ${p => p.$color};
  }

  h2 {
    font-family: var(--font-mono);
    font-size: var(--fs-md);
    font-weight: 700;
    line-height: var(--lh-snug);
  }

  p {
    font-size: var(--fs-sm);
    color: var(--muted);
  }

  .rule {
    flex: 1 1 var(--space-8);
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
