import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  /* Design Tokens */
  :root {
    --color-bg-base: #121212;
    --color-bg-surface: #222222;
    --color-bg-interact: #303030;
    --color-text-primary: #F3F3F3;
    --color-text-muted: #999999;
    --shape-sharp: 0px;
    --shape-pill: 9999px;
    --shape-circle: 50%;
    --space-2xs: 4px;
    --space-xs: 8px;
    --space-sm: 16px;
    --space-md: 24px;
    --space-fluid-sm: clamp(16px, 2vw, 32px);
    --space-fluid-md: clamp(32px, 5vw, 64px);
    --space-fluid-lg: clamp(64px, 10vw, 120px);
    --layer-base: 0;
    --layer-float: 10;
    --layer-overlay: 100;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: var(--color-bg-base);
    color: var(--color-text-primary);
    min-height: 100vh;
  }

  html, body, #root {
    height: 100%;
  }

  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: var(--color-bg-surface);
  }

  ::-webkit-scrollbar-thumb {
    background: var(--color-bg-interact);
    border-radius: 0px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: var(--color-text-muted);
  }
`;

export default GlobalStyles;
