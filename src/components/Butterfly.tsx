import {interpolate, useCurrentFrame} from 'remotion';

// Ekranda dalgalı bir yol izleyerek uçan, kanat çırpan kelebek.
export const Butterfly: React.FC<{from: number; to: number}> = ({from, to}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > to) return null;
  const t = interpolate(frame, [from, to], [0, 1]);
  const x = interpolate(t, [0, 1], [-100, 2000]);
  const y = 600 + Math.sin(t * Math.PI * 4) * 140;
  const flap = 0.35 + Math.abs(Math.sin(frame / 2.5)) * 0.65;

  return (
    <svg width="1920" height="1080" style={{position: 'absolute'}}>
      <g transform={`translate(${x} ${y}) rotate(${Math.cos(t * Math.PI * 4) * 20})`}>
        <g transform={`scale(${flap} 1)`}>
          <ellipse cx="-38" cy="-22" rx="38" ry="30" fill="#ff6fb5" />
          <ellipse cx="38" cy="-22" rx="38" ry="30" fill="#ff6fb5" />
          <ellipse cx="-28" cy="22" rx="26" ry="22" fill="#b56dff" />
          <ellipse cx="28" cy="22" rx="26" ry="22" fill="#b56dff" />
        </g>
        <ellipse rx="7" ry="36" fill="#3a2a1a" />
        <path d="M -3 -34 Q -14 -58 -22 -62 M 3 -34 Q 14 -58 22 -62" stroke="#3a2a1a" strokeWidth="3" fill="none" />
      </g>
    </svg>
  );
};
