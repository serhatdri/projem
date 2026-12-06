import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

// Gülümseyen güneş: doğar, ışınları döner, yağmurda bulutun arkasına saklanır.
export const Sun: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const rise = spring({frame, fps, config: {damping: 200}, durationInFrames: 90});
  const y = interpolate(rise, [0, 1], [900, 220]);
  const hide = interpolate(frame, [420, 450, 500, 530], [1, 0.35, 0.35, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const rays = Array.from({length: 12});

  return (
    <svg width="1920" height="1080" style={{position: 'absolute', opacity: hide}}>
      <g transform={`translate(1560 ${y})`}>
        <g transform={`rotate(${frame * 0.8})`}>
          {rays.map((_, i) => (
            <rect key={i} x="-8" y="-170" width="16" height="50" rx="8" fill="#ffd23f" transform={`rotate(${i * 30})`} />
          ))}
        </g>
        <circle r="105" fill="#ffd23f" />
        <circle cx="-35" cy="-20" r="11" fill="#5a3d1e" />
        <circle cx="35" cy="-20" r="11" fill="#5a3d1e" />
        <circle cx="-60" cy="20" r="16" fill="#ff9e80" opacity="0.7" />
        <circle cx="60" cy="20" r="16" fill="#ff9e80" opacity="0.7" />
        <path d="M -40 25 Q 0 65 40 25" stroke="#5a3d1e" strokeWidth="8" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};
