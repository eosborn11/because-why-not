// The lines of the Home loading terminal, copied from the Figma frame ("06 Home / Loading").
// "ok" lines are lime; the last line is cyan and is followed by a blinking cursor.
export type TerminalLine = { text: string; tone: 'ok' | 'busy' };

export const terminalLines: TerminalLine[] = [
  { text: '> OPENING FILE CABINET… OK', tone: 'ok' },
  { text: '> CHECKING CLEARANCE…… OK', tone: 'ok' },
  { text: '> UNLOCKING MISSION FILES… OK', tone: 'ok' },
  { text: '> DECRYPTING YOUR LIST…', tone: 'busy' },
];

export const cursorChar = '█';

// The bar in the frame is 200 of 306 wide. The animation starts there, then keeps filling.
export const startProgress = 200 / 306;

// Milliseconds the bar takes to fill from empty to full.
export const fillDuration = 4000;
