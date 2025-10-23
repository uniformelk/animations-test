import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import { Center, Text3D, Environment } from '@react-three/drei'

export default function ModelText() {
  return (
    <>
      <Center>
        <Text3D
          font="/unison_bold.json"
          size={1}
          height={0.35}
          bevelEnabled
          bevelSize={0.02}
          bevelThickness={0.03}
          curveSegments={24}
        >
          AI
          <meshPhysicalMaterial
            // “vidrio”
            transmission={1}          // 1 = totalmente transmitivo (transparente físico)
            transparent                // permite alpha interna
            roughness={0.05}           // bajo = más brillante
            metalness={0.0}            // vidrio no metálico
            ior={1.5}                  // índice de refracción (vidrio ~1.5)
            thickness={0.6}            // grosor para refracción/atenuación
            attenuationColor={'#aaffee'}  // tinte sutil
            attenuationDistance={2.0}
            clearcoat={1}              // capa especular extra
            clearcoatRoughness={0.1}
            envMapIntensity={1.2}      // empuja reflejos
          />
        </Text3D>
      </Center>
    </>
  );
}
