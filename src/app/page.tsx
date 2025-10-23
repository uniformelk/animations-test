'use client';

import {Suspense, useEffect, useRef} from 'react';
import {Canvas, useFrame} from '@react-three/fiber';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import type {Group} from 'three';
import {MathUtils} from 'three';

import BackgroundTexture from './components/background';
import ModelText from './components/model_text';
import { Center, Image } from '@react-three/drei';
import IgniteEmitter from './components/ignite_emiter';
import CanvasLoader from './components/canvas_loader';

gsap.registerPlugin(ScrollTrigger);

const ROTATION_RANGE = Math.PI / 4;

type SceneProps = {
  rotationTarget: React.MutableRefObject<number>;
};

function Scene({rotationTarget}: SceneProps) {
  const groupRef = useRef<Group>(null);

  useFrame(() => {
    if (!groupRef.current) {
      return;
    }

    groupRef.current.rotation.y = MathUtils.lerp(
      groupRef.current.rotation.y,
      rotationTarget.current,
      0.075,
    );
  });

  return (
    <>
      <group ref={groupRef}>
        <BackgroundTexture />
        <ModelText />
        <IgniteEmitter color='#ff7a00'/>
      </group>
      <Center position={[0, 0, -0.4]}>
        <Image url="/logo.png" transparent opacity={1} scale={[5,1]} />
      </Center>
    </>
  );
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rotationTarget = useRef(0);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    const updateScrollTrigger = () => {
      ScrollTrigger.update();
    };

    lenis.on('scroll', updateScrollTrigger);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          rotationTarget.current = gsap.utils.mapRange(0, 1, 0, ROTATION_RANGE, self.progress);
        },
      });
    }, containerRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(updateLenis);
      lenis.off('scroll', updateScrollTrigger);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-[280vh] bg-black text-white">
      <div className="pointer-events-none sticky top-0 h-screen w-full">
        <Canvas camera={{position: [0, 0.1, 2]}}>
          <Suspense fallback={<CanvasLoader />}>
            <Scene rotationTarget={rotationTarget} />
          </Suspense>
        </Canvas>
      </div>

      <section className="pointer-events-auto relative z-10 mx-auto flex min-h-screen max-w-4xl items-center px-6">
        <p className="text-lg text-neutral-200">
          Desplázate para girar suavemente la escena. Aquí podrás agregar las demás animaciones que
          tengas planeadas.
        </p>
      </section>
      <section className="pointer-events-auto mx-auto flex min-h-screen max-w-4xl items-center px-6 text-neutral-400">
        <p>
          Lenis mantiene el scroll suave, mientras GSAP sincroniza el progreso con la rotación del
          canvas. Puedes añadir más secciones o elementos interactivos en estas áreas.
        </p>
      </section>
      <section className="pointer-events-auto mx-auto flex min-h-screen max-w-4xl items-center px-6 text-neutral-400">
        <p>
          Lenis mantiene el scroll suave, mientras GSAP sincroniza el progreso con la rotación del
          canvas. Puedes añadir más secciones o elementos interactivos en estas áreas.
        </p>
      </section>
    </div>
  );
}
