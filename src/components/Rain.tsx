import {interpolate, random, useCurrentFrame} from 'remotion';

// Kısa bir yaz yağmuru; damlalar rastgele ama her render'da aynı.
export const Rain: React.FC<{from: number; to: number}> = ({from, to}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > to) return null;
  const opacity = interpolate(frame, [from, from + 10, to - 10, to], [0, 1, 1, 0]);
  const drops = Array.from({length: 90});

  return (
    <svg width="1920" height="1080" style={{position: 'absolute', opacity}}>
      {drops.map((_, i) => {
        const x = random(`x${i}`) * 1920;
        const y = ((random(`y${i}`) * 1080 + (frame - from) * 22) % 1000) + 60;
        return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 30} stroke="#3d8bfd" strokeWidth="5" strokeLinecap="round" />;
      })}
    </svg>
  );
};
