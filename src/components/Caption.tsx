import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {text: string; from: number; to: number; top?: number};

// Çocuklar için büyük, yuvarlak hatlı, zıplayarak gelen yazı.
export const Caption: React.FC<Props> = ({text, from, to, top = 120}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < from || frame > to) return null;
  const pop = spring({frame: frame - from, fps, config: {damping: 9}});
  const fade = interpolate(frame, [to - 15, to], [1, 0], {extrapolateLeft: 'clamp'});

  return (
    <AbsoluteFill style={{alignItems: 'center', top}}>
      <div
        style={{
          transform: `scale(${pop})`,
          opacity: fade,
          fontFamily: '"Comic Sans MS", "Chalkboard SE", "Trebuchet MS", sans-serif',
          fontWeight: 900,
          fontSize: 110,
          color: '#fff',
          WebkitTextStroke: '6px #264653',
          paintOrder: 'stroke',
          textShadow: '0 8px 0 rgba(38,70,83,0.35)',
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};
