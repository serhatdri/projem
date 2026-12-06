import {Composition} from 'remotion';
import {OrmandaBirGun} from './OrmandaBirGun';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="OrmandaBirGun"
    component={OrmandaBirGun}
    durationInFrames={600}
    fps={30}
    width={1920}
    height={1080}
  />
);
