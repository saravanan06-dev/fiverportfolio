// Original illustrations: cover art (not product screenshots) and capability icons.
const icons = {
  python: 'M12 3H9v5h7v4H5v5h3M12 21h3v-5H8v-4h11V7h-3',
  eda: 'M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.5 15.5 21 21M7.5 12v-2M10.5 12V8M13.5 12v-3',
  ml: 'M4 20 20 4M6 9h.1M9 6h.1M9 11h.1M15 17h.1M18 14h.1M14 13h.1',
  deep: 'M5 6v12M12 3v18M19 8v8M5 6l7-3M5 6l7 6-7 6 7 3M12 3l7 5-7 4 7 4-7 5',
  eval: 'M4 17a8 8 0 1 1 16 0M12 17l4-6M3 21h18',
  viz: 'M4 3v17h17M8 16v-4M12 16V8M16 16v-6M7 8l5-4 8 4',
  bi: 'M3 4h18v16H3zM3 9h18M10 9v11M14 16v-3M17 16v-5',
  sql: 'M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  git: 'M7 4v16M7 15c10 0 10-3 10-7M7 4h.1M7 20h.1M17 8h.1',
  server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.1M8 17h.1M12 7h5M12 17h5',
  web: 'M9 7 4 12l5 5M15 7l5 5-5 5',
};
export const Icon = ({ name }) => (<svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>);
