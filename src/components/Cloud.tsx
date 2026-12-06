import {interpolateColors, useCurrentFrame} from 'remotion';

type Props = {startX: number; y: number; speed: number; scale?: number};

// Gökyüzünde yavaşça süzülen bulut; ekrandan çıkınca baştan gelir.
export const Cloud: React.FC<Props> = ({startX, y, speed, scale = 1}) => {
  const frame = useCurrentFrame();
  const x = ((startX + frame * speed + 400) % 2400) - 400;
  const color = interpolateColors(frame, [420, 450, 500, 530], ['#ffffff', '#9aa5b1', '#9aa5b1', '#ffffff']);

  return (
    <svg width="1920" height="1080" style={{position: 'absolute'}}>
      <g transform={`translate(${x} ${y}) scale(${scale})`} fill={color}>
        <ellipse cx="0" cy="0" rx="90" ry="55" />
        <ellipse cx="80" cy="-30" rx="80" ry="65" />
        <ellipse cx="160" cy="0" rx="90" ry="55" />
        <rect x="0" y="0" width="160" height="55" />
      </g>
    </svg>
  );
};
