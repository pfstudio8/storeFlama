'use strict';
const paths = {
  search: '<circle cx="10.6" cy="10.6" r="7.65"/><path d="m16.3 16.3 5 5"/>',
  heart:
    '<path d="M20.6 5.1a5.55 5.55 0 0 0-7.85 0L12 6l-.8-.9a5.55 5.55 0 0 0-7.85 7.85L12 21.2l8.6-8.25a5.55 5.55 0 0 0 0-7.85Z"/>',
  bag: '<path d="M4.2 7h15.6l1 14H3.2L4.2 7ZM8.5 9V6a3.5 3.5 0 0 1 7 0v3"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  prev: '<path d="m14.5 5-7 7 7 7"/>',
  next: '<path d="m9.5 5 7 7-7 7"/>',
  menu: '<path d="M2 5h20M2 12h20M2 19h20"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  minus: '<path d="M4 12h16"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  trash: '<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  truck:
    '<path d="M5 18H2V5h13v13H9m6 0h1m4 0h2v-6l-3-4h-4m0 5h7"/><circle cx="7" cy="18" r="2.3"/><circle cx="18" cy="18" r="2.3"/>',
  ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.25"/><circle cx="17.4" cy="6.7" r=".6"/>',
  wa: '<path d="M3.6 17a9.55 9.55 0 1 1 3.7 3.6L2 22Z"/><path stroke="none" fill="currentColor" d="M8.3 6.8q-.7 0-1.3 1c-1.4 2.2 1.4 6.6 5 8.5 2.5 1.3 4.5 1.1 5.3-.6.4-1 .3-1.3-.1-1.5L15 13c-.4-.2-.6-.1-.8.2l-1 1.1c-1.8-.8-3.1-2.1-3.8-3.6l.9-1.2c.2-.3.1-.6 0-.9l-.9-1.8Z"/>',
};
const icon = (k) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + paths[k] + '</svg>';
