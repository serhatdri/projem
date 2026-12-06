import {interpolate, useCurrentFrame} from 'remotion';

const COLORS = ['#e63946', '#f4a261', '#ffd23f', '#52b788', '#3d8bfd', '#7b2ff7'];

// Yağmurdan sonra soldan sağa çizilen gökkuşağı.
export const Rainbow: React.FC<{from: number}> = ({from}) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [from, from + 45], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (draw === 0) return null;

  return (
    <svg width="1920" height="1080" style={{position: 'absolute'}}>
      {COLORS.map((c, i) => {
        const r = 620 - i * 34;
        const len = Math.PI * r;
        return (
          <path
            key={c}
            d={`M ${960 - r} 1000 A ${r} ${r} 0 0 1 ${960 + r} 1000`}
            stroke={c}
            strokeWidth="34"
            fill="none"
            opacity="0.85"
            strokeDasharray={len}
            strokeDashoffset={len * (1 - draw)}
          />
        );
      })}
    </svg>
  );
};
