import {AbsoluteFill, interpolate, interpolateColors, useCurrentFrame} from 'remotion';

// Şafaktan aydınlık güne geçen gökyüzü, yağmurda hafifçe kararır.
export const Sky: React.FC = () => {
  const frame = useCurrentFrame();
  const top = interpolateColors(frame, [0, 90, 420, 450, 500, 530], ['#2b2d6e', '#4fb3ff', '#4fb3ff', '#7d8ea3', '#7d8ea3', '#5ec4ff']);
  const bottom = interpolateColors(frame, [0, 90, 420, 450, 500, 530], ['#ff9a76', '#cdeeff', '#cdeeff', '#b9c4cf', '#b9c4cf', '#d8f3ff']);
  const hill = interpolate(frame, [0, 90], [0.6, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: `linear-gradient(${top}, ${bottom})`}}>
      <svg width="1920" height="1080" style={{position: 'absolute', filter: `brightness(${hill})`}}>
        <ellipse cx="400" cy="1080" rx="900" ry="260" fill="#7cc96b" />
        <ellipse cx="1600" cy="1100" rx="900" ry="300" fill="#5fb85a" />
        <rect x="0" y="960" width="1920" height="120" fill="#4ea64b" />
      </svg>
    </AbsoluteFill>
  );
};
