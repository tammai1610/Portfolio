import { drawings, type DrawingName } from './drawings';
import type { Drawing } from './types';

type Props = {
  name: DrawingName;
  /** What the drawing shows, for screen readers. Leave empty for decorative art. */
  label?: string;
  className?: string;
  /** Unique id prefix, needed when the drawing holds a photo (for its clip path). */
  id?: string;
  photo?: { src: string; alt: string };
  /** Hero only: the ink draws on and the color prints in, once. */
  animate?: boolean;
  preserveAspectRatio?: string;
};

/**
 * Renders a riso drawing: flat color printed 3 to 4px off the line (misregistration),
 * then the wobbly ink line on top. Pure SVG, rendered on the server, so it shows
 * without JavaScript.
 */
export function Riso({ name, label, className, id, photo, animate, preserveAspectRatio }: Props) {
  const art = drawings[name] as Drawing;
  const clipId = `${id ?? name}-clip`;
  const decorative = !label;
  let i = 0;

  return (
    <svg
      viewBox={`0 0 ${art.w} ${art.h}`}
      className={['riso', animate ? 'riso--draw' : '', className].filter(Boolean).join(' ')}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={label}
      preserveAspectRatio={preserveAspectRatio}
      focusable="false"
    >
      <g className="riso__fill">
        {art.fills.map((f, k) => (
          <path key={k} d={f.d} fill={`var(--${f.c})`} fillOpacity={f.o} fillRule="evenodd" />
        ))}
      </g>

      {photo && art.photo && (
        <g className="riso__photo">
          <clipPath id={clipId}>
            <path d={art.photo.clip} />
          </clipPath>
          <image
            href={photo.src}
            x={art.photo.x}
            y={art.photo.y}
            width={art.photo.w}
            height={art.photo.h}
            preserveAspectRatio="xMidYMin slice"
            clipPath={`url(#${clipId})`}
          >
            <title>{photo.alt}</title>
          </image>
        </g>
      )}

      <g className="riso__ink" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {art.ink.map((p, k) => (
          <path
            key={k}
            d={p.d}
            stroke={`var(--${p.c ?? 'ink'})`}
            strokeWidth={p.w}
            pathLength={1}
            style={animate ? ({ '--i': i++ } as React.CSSProperties) : undefined}
          />
        ))}
      </g>

      <g className="riso__letters">
        {art.text.map((t, k) => (
          <text
            key={k}
            x={t.x}
            y={t.y}
            fontSize={t.size}
            textAnchor={t.anchor as 'middle' | 'start' | 'end'}
            transform={t.rotate ? `rotate(${t.rotate} ${t.x} ${t.y})` : undefined}
            fill={`var(--${t.c ?? 'ink'})`}
          >
            {t.t}
          </text>
        ))}
      </g>
    </svg>
  );
}
