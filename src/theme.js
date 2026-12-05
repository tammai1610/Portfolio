/* Design tokens for 'Mai' Memoirs, the souvenir shop. Change a color here and it changes everywhere. */
export const C = {
  paper:   '#EEF0EE',
  card:    '#F7F8F6',
  ink:     '#0F2038',
  inkSoft: '#2C4463',
  muted:   '#4A5A66',
  matcha:  '#1E5F6B',
  teal:    '#2C7480',
  sage:    '#6FA8A0',
  sageDim: '#B4CFC9',
  dust:    '#8B9AA0',
  glass:   '#DCE6EE',
  red:     '#C8423B',
  sky:     '#8FB8C4',
  gold:    '#EDBE5C',
  sand:    '#F2D3A0',
  film:    '#050B14',
  brass:   '#C9A24A',
  brassHi: '#EBD38A',
  oak:     '#9A6B3F',
  oakDark: '#6E4A2A',
};

export const F = {
  display: "'DM Serif Display', Georgia, serif",
  body:    "'Caladea', Cambria, Georgia, serif",
  label:   "'Be Vietnam Pro', system-ui, sans-serif",
  hand:    "'Kalam', 'Comic Neue', cursive",
  mono:    "'Courier Prime', ui-monospace, Menlo, monospace",
};

export const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Caladea:ital,wght@0,400;0,700;1,400;1,700&family=Be+Vietnam+Pro:wght@500;600;700&family=Kalam:wght@300;400&family=Courier+Prime:wght@400;700&display=swap';

/* Shape language. Three rhymes repeat across the shop:
   1. the arch of the shop window (big curved top, small rounded bottom)
   2. the scalloped awning edge (opens every section)
   3. soft corners from one scale, never square */
export const R = { xs: 8, sm: 12, md: 18, lg: 26, pill: 999 };
export const arch = (top, bottom = R.md) => `${top} ${top} ${bottom}px ${bottom}px`;
