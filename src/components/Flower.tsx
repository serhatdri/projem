import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {x: number; delay: number; color: string};

// Açılan çiçek: sap uzar, taç yapraklar patlar gibi açılır.
export const Flower: React.FC<Props> = ({x, delay, color}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const bloom = spring({frame: frame - delay, fps, config: {damping: 8}});
  const petals = Array.from({length: 6});

  return (
    <svg width="1920" height="1080" style={{position: 'absolute'}}>
      <g transform={`translate(${x} 1010)`}>
        <rect x="-4" y={-90 * Math.min(bloom, 1)} width="8" height={90 * Math.min(bloom, 1)} fill="#3b7d2f" />
        <g transform={`translate(0 -95) scale(${bloom}) rotate(${frame})`}>
          {petals.map((_, i) => (
            <ellipse key={i} cx="0" cy="-22" rx="14" ry="22" fill={color} transform={`rotate(${i * 60})`} />
          ))}
          <circle r="14" fill="#ffd23f" />
        </g>
      </g>
    </svg>
  );
};
