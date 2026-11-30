export type Ink = 'ink' | 'paper' | 'red' | 'mustard' | 'cobalt' | 'blue' | 'kraft';

export type Drawing = {
  w: number;
  h: number;
  fills: { d: string; c: string; o?: number }[];
  ink: { d: string; w: number; c?: string }[];
  text: { x: number; y: number; t: string; size: number; rotate: number; anchor: string; c?: string }[];
  photo?: { x: number; y: number; w: number; h: number; clip: string };
  inner?: { x: number; y: number; w: number; h: number };
};
