import {AbsoluteFill} from 'remotion';
import {Bird} from './components/Bird';
import {Butterfly} from './components/Butterfly';
import {Caption} from './components/Caption';
import {Cloud} from './components/Cloud';
import {Flower} from './components/Flower';
import {Rain} from './components/Rain';
import {Rainbow} from './components/Rainbow';
import {Sky} from './components/Sky';
import {Sun} from './components/Sun';
import {Tree} from './components/Tree';

// "Ormanda Bir Gün": 20 saniyelik, 30 fps doğa animasyonu.
// 0-3 sn güneş doğar · 2-5 sn ağaçlar büyür · 5-7 sn çiçekler açar
// 7-15 sn kelebek ve kuş · 14-17 sn yağmur · 16-20 sn gökkuşağı
export const OrmandaBirGun: React.FC = () => (
  <AbsoluteFill>
    <Sky />
    <Sun />
    <Cloud startX={100} y={180} speed={1.2} />
    <Cloud startX={900} y={300} speed={0.8} scale={0.8} />
    <Cloud startX={1500} y={140} speed={1} scale={1.1} />
    <Rainbow from={490} />
    <Tree x={260} delay={60} size={1.1} />
    <Tree x={620} delay={75} size={0.8} color="#3fa34d" />
    <Tree x={1350} delay={90} size={0.95} color="#2b9348" />
    <Tree x={1720} delay={105} size={0.75} color="#3fa34d" />
    <Flower x={450} delay={150} color="#ff6fb5" />
    <Flower x={820} delay={160} color="#ffffff" />
    <Flower x={980} delay={170} color="#b56dff" />
    <Flower x={1150} delay={180} color="#ff9f1c" />
    <Flower x={1540} delay={190} color="#e63946" />
    <Butterfly from={210} to={450} />
    <Bird from={300} to={420} y={330} />
    <Bird from={320} to={440} y={390} />
    <Rain from={420} to={500} />
    <Caption text="Ormanda Bir Gün" from={30} to={170} />
    <Caption text="Merhaba kelebek!" from={230} to={330} />
    <Caption text="Yağmur yağıyor..." from={425} to={495} />
    <Caption text="Doğayı Sevelim!" from={510} to={600} />
  </AbsoluteFill>
);
