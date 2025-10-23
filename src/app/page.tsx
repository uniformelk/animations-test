'use client';
import {Canvas} from '@react-three/fiber';
import {Text3D, OrbitControls, Environment, Sky, Center, } from '@react-three/drei';
import BackgroundTexture from './components/background';
import ModelText from './components/model_text';

export default function Home() {
 return (
    <div className="relative w-full h-screen">
      <Canvas className='w-full h-full absolute top-0 left-0' camera={{ position: [0, 0.1, 2]}}>
        <fog attach="fog" args={['#000000', 8.5, 12]} />
        <ambientLight />
        <spotLight intensity={0.5} angle={0.2} penumbra={0} position={[5, 15, 10]} />
        <BackgroundTexture/>
        <ModelText/>
      </Canvas>

    </div> 
  );
}
