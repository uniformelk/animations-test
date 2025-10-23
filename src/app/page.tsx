'use client';

import {useRef} from 'react';

import AnimationCanvas from './components/animation_canvas';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative min-h-[280vh] bg-black text-white">
      <div className="pointer-events-none sticky top-0 h-screen w-full">
        <AnimationCanvas containerRef={containerRef} />
      </div>

      <section className="pointer-events-auto relative z-10 mx-auto flex min-h-screen max-w-4xl items-center px-6">
        <p className="text-lg text-neutral-200">
          Desplazate para girar suavemente la escena. Aqui podras agregar las demas animaciones que
          tengas planeadas.
        </p>
      </section>

      <section className="pointer-events-auto mx-auto flex min-h-screen max-w-4xl items-center px-6 text-neutral-400">
        <p>
          Lenis mantiene el scroll suave, mientras GSAP sincroniza el progreso con la rotacion del
          canvas. Puedes anadir mas secciones o elementos interactivos en estas areas.
        </p>
      </section>
    </div>
  );
}
