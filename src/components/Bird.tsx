import {interpolate, useCurrentFrame} from 'remotion';

// Sağdan sola süzülen, kanat çırpan küçük kuş.
export const Bird: React.FC<{from: number; to: number; y: number}> = ({from, to, y}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > to) return null;
  const x = interpolate(frame, [from, to], [2000, -150]);
  const wing = Math.sin(frame / 3) * 28;

  return (
    <svg width="1920" height="1080" style={{position: 'absolute'}}>
      <g transform={`translate(${x} ${y + Math.sin(frame / 10) * 20})`}>
        <path d={`M -45 ${wing} Q -22 -10 0 0 Q 22 -10 45 ${wing}`} stroke="#264653" strokeWidth="7" fill="none" strokeLinecap="round" />
        <circle cx="0" cy="2" r="9" fill="#264653" />
      </g>
    </svg>
  );
};
