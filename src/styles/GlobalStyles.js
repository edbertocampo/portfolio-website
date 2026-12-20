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

    /* Layout */
    --section-max-width: 1200px;
    --gutter: clamp(20px, 5vw, 40px);
    --section-padding-x: var(--gutter);
    --section-y: clamp(64px, 10vw, 128px);
    --nav-height: 64px;
    --measure: 65ch;            /* comfortable line length for body copy */
    --tap: 44px;                /* minimum touch target (WCAG 2.5.5 / Apple HIG) */

    /* Spacing: 4px base, 8pt grid */
    --space-1: 4px;
    --space-2: 8px;
    --space-3: 12px;
    --space-4: 16px;
    --space-5: 24px;
    --space-6: 32px;
    --space-7: 48px;
    --space-8: 64px;
    --space-9: 96px;
    --pad-card: clamp(20px, 3vw, 24px);
    --pad-panel: clamp(24px, 5vw, 56px);

    /* Type scale (~1.25 ratio, fluid at the large end) */
    --fs-xs: 13px;
    --fs-sm: 14px;
    --fs-base: 16px;
    --fs-md: 18px;
    --fs-lg: clamp(20px, 1.2vw + 15px, 24px);
    --fs-xl: clamp(22px, 2vw + 14px, 32px);
    --fs-2xl: clamp(28px, 3.2vw + 16px, 48px);
    --fs-3xl: clamp(40px, 5vw + 20px, 72px);
    --fs-display: clamp(64px, 11vw + 20px, 144px);
    --lh-tight: 1.05;
    --lh-snug: 1.3;
    --lh-body: 1.65;

    /* Corners */
    --radius-sm: 4px;   /* tags, chips, small markers */
    --radius-md: 8px;   /* buttons, inputs, icon buttons */
    --radius-lg: 12px;  /* cards, panels, code blocks, photo, dialogs */

    @media (min-width: 768px) {
      --nav-height: 72px;
    }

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
    font-size: var(--fs-base);
    line-height: var(--lh-body);
  }

  h1, h2, h3, h4, h5, h6 {
    color: var(--text);
    font-family: var(--font-heading);
    font-weight: 700;
    line-height: var(--lh-tight);
    text-wrap: balance;
  }

  p { text-wrap: pretty; }

  img, svg { max-width: 100%; }

  a {
    color: var(--text);
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover { color: var(--yellow); }
  }

  :focus-visible {
    outline: 2px solid var(--yellow);
    outline-offset: 3px;
    border-radius: var(--radius-sm);
  }

  input, textarea, select, button {
    font: inherit;
  }

  /* Native cursor is hidden only while the custom one is active (mouse devices) */
  html.custom-cursor,
  html.custom-cursor * {
    cursor: none !important;
  }
  html.custom-cursor :is(input, textarea, select, [contenteditable="true"]) {
    cursor: text !important;
  }

  ::selection {
    background: var(--yellow);
    color: var(--bg);
  }
`;

export default GlobalStyles;
