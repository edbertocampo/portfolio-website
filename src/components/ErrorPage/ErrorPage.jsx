import PropTypes from 'prop-types';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Logo from '../common/Logo';

const Page = styled(motion.main)`
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: var(--space-5);
  max-width: var(--section-max-width);
  margin: 0 auto;
  padding: var(--space-8) var(--gutter);

  .code {
    font-family: var(--font-heading);
    font-weight: 800;
    font-size: var(--fs-display);
    line-height: 0.9;
    letter-spacing: -0.04em;
    color: var(--text);
    span { color: var(--red); }
  }

  .prompt { font-size: var(--fs-sm); color: var(--yellow); }

  p.message {
    font-size: var(--fs-md);
    line-height: var(--lh-body);
    color: var(--text-2);
    max-width: var(--measure);
  }
`;

const HomeLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 0 var(--space-5);
  margin-top: var(--space-2);
  font-size: var(--fs-sm);
  font-weight: 700;
  color: var(--bg);
  background: var(--text);
  border-radius: var(--radius-md);
  transition: background 0.2s ease;

  &:hover { color: var(--bg); background: var(--yellow); }
`;

const messages = {
  404: 'The page you are looking for seems to have gone on an unexpected adventure.',
  500: 'Oops! Something went wrong on our end. We are working to fix it.',
  503: 'Service temporarily unavailable. Please try again later.',
};

const ErrorPage = ({ errorCode = 500, customMessage }) => (
  <Page initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
    <Link to="/" aria-label="Edbert Ocampo, home"><Logo height={28} /></Link>
    <p className="prompt">~/edbert $ open {typeof window !== 'undefined' ? window.location.pathname : ''}</p>
    <h1 className="code">{errorCode}<span>.</span></h1>
    <p className="message">{customMessage || messages[errorCode] || 'An unexpected error occurred.'}</p>
    <HomeLink to="/">Return to Homepage</HomeLink>
  </Page>
);

ErrorPage.propTypes = {
  errorCode: PropTypes.number,
  customMessage: PropTypes.string,
};

export default ErrorPage;
