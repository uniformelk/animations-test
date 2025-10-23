import * as THREE from 'three'
import { useTexture, Environment } from '@react-three/drei'

export default function BackgroundTexture() {
  const tex = useTexture('/BG.png')
  tex.colorSpace = THREE.SRGBColorSpace

  return (
    <Environment background resolution={1920} blur={0.04} backgroundIntensity={0.3}>
      {/* Plano enorme curvado o esférico para “envolver” la cámara */}
      <mesh>
        <sphereGeometry args={[50, 64, 64]} />
        <meshBasicMaterial map={tex} side={THREE.BackSide} />
      </mesh>

      
    </Environment>
  )
}
