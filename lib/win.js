// Lets browser-style files (public/content.js, public/pf-render.js) run inside Pages Functions.
// They assign to `window.X`; on the server `window` is the global object. Import this first.
if (typeof globalThis.window === 'undefined') globalThis.window = globalThis;
