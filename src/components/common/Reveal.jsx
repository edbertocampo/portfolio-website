import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

/** Fades and lifts its children into place the first time they scroll into view. */
const Reveal = ({ children, delay = 0, y = 32, as = 'div', className, style }) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
};

Reveal.propTypes = {
  children: PropTypes.node,
  delay: PropTypes.number,
  y: PropTypes.number,
  as: PropTypes.string,
  className: PropTypes.string,
  style: PropTypes.object,
};

export default Reveal;
