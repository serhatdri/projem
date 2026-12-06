import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {x: number; delay: number; size?: number; color?: string};

// Yerden yaylanarak büyüyen, rüzgârda hafifçe sallanan ağaç.
export const Tree: React.FC<Props> = ({x, delay, size = 1, color = '#2e8b3e'}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const grow = spring({frame: frame - delay, fps, config: {damping: 10, mass: 0.8}});
  const sway = Math.sin(frame / 25 + x) * 2;

  return (
    <svg width="1920" height="1080" style={{position: 'absolute'}}>
      <g transform={`translate(${x} 990) scale(${size * grow}) rotate(${sway})`}>
        <rect x="-22" y="-200" width="44" height="200" rx="10" fill="#8b5a2b" />
        <circle cx="0" cy="-260" r="120" fill={color} />
        <circle cx="-85" cy="-200" r="80" fill={color} />
        <circle cx="85" cy="-200" r="80" fill={color} />
        <circle cx="-40" cy="-290" r="22" fill="#e63946" />
        <circle cx="50" cy="-230" r="22" fill="#e63946" />
        <circle cx="-70" cy="-190" r="22" fill="#e63946" />
      </g>
    </svg>
  );
};
