import { createGlobalStyle } from 'styled-components';
import '@fontsource-variable/jost';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';

const GlobalStyles = createGlobalStyle`
  :root {
    /* Bauhaus Terminal palette */
    --bg: #0D0F12;
    --surface: #14171C;
    --line: #2A2F38;
    --text: #E8E6E1;
    --text-2: #C5C8CC;
    --muted: #9AA0A6;
    --red: #E5483A;
    --blue: #3B6FE0;
    --blue-text: #7FA6F5;
    --yellow: #F5C242;
    --ok: #6FCF8E;

    /* Legacy names, mapped onto the new palette */
    --navy: var(--bg);
    --light-navy: var(--line);
    --lightest-navy: var(--line);
    --slate: var(--text-2);
    --light-slate: var(--text-2);
    --lightest-slate: var(--text);
    --white: var(--text);
    --green: var(--yellow);
    --green-tint: rgba(245, 194, 66, 0.1);

    --section-max-width: 1200px;
    --section-padding-x: clamp(20px, 5vw, 40px);
    --nav-height: 72px;

    --font-heading: 'Jost Variable', 'Jost', sans-serif;
    --font-body: 'JetBrains Mono', ui-monospace, monospace;
    --font-mono: 'JetBrains Mono', ui-monospace, monospace;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: var(--nav-height);
    overflow-x: hidden;
    width: 100%;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
  }

  body {
    width: 100%;
    min-height: 100vh;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    background-color: var(--bg);
    background-image:
      linear-gradient(#171A20 1px, transparent 1px),
      linear-gradient(90deg, #171A20 1px, transparent 1px);
    background-size: 40px 40px;
    color: var(--text-2);
    font-family: var(--font-body);
    font-size: 15px;
    line-height: 1.6;
  }

  h1, h2, h3, h4, h5, h6 {
    color: var(--text);
    font-family: var(--font-heading);
    font-weight: 700;
    line-height: 1.1;
  }

  a {
    color: var(--text);
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover { color: var(--yellow); }
  }

  :focus-visible {
    outline: 2px solid var(--yellow);
    outline-offset: 3px;
  }

  input, textarea, select, button {
    font: inherit;
  }

  ::selection {
    background: var(--yellow);
    color: var(--bg);
  }
`;

export default GlobalStyles;
