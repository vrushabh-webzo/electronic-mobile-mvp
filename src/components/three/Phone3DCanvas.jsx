import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Float, OrbitControls } from '@react-three/drei';
import { useMediaQuery, usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import PhoneModel from './PhoneModel';

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export default function Phone3DCanvas({
  color = '#C86D44',
  fallbackImage,
  fallbackAlt = 'Flagship Smartphone',
  interactive = false,
  scrollRotation = 0,
  className = 'h-[440px] w-full',
}) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [webglSupported] = useState(() => isWebGLAvailable());
  const isMobile = useMediaQuery('(max-width: 768px)');
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    if (interactive || reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setMouseTilt({ x: nx, y: ny });
  };

  if (!webglSupported) {
    return (
      <div className={`flex items-center justify-center overflow-hidden rounded-[24px] bg-[#EFECE6] ${className}`}>
        {fallbackImage ? (
          <img src={fallbackImage} alt={fallbackAlt} className="h-full w-full object-cover" />
        ) : (
          <p className="label-micro">3D Preview Unavailable</p>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouseTilt({ x: 0, y: 0 })}
      className={`relative select-none ${className}`}
      aria-label={interactive ? 'Interactive 3D smartphone viewer' : '3D smartphone showcase'}
    >
      <Suspense
        fallback={
          <div className="flex h-full w-full animate-pulse items-center justify-center rounded-[24px] bg-paleGray/50">
            <span className="label-micro">Rendering 3D Studio...</span>
          </div>
        }
      >
        <Canvas
          shadows
          dpr={[1, isMobile ? 1.25 : 2]}
          frameloop={inView ? 'always' : 'never'}
          camera={{ position: [0, 0, 5.2], fov: 38 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[5, 6, 5]} intensity={1.4} castShadow />
          <directionalLight position={[-4, -2, -4]} intensity={0.45} color="#A8B3A0" />

          <Environment preset="studio" />

          <Float
            speed={reducedMotion ? 0 : 1.6}
            rotationIntensity={reducedMotion || interactive ? 0 : 0.18}
            floatIntensity={reducedMotion || interactive ? 0 : 0.35}
          >
            <PhoneModel
              color={color}
              scrollRotation={scrollRotation}
              mouseTilt={mouseTilt}
              interactive={interactive}
            />
          </Float>

          <ContactShadows
            position={[0, -1.9, 0]}
            opacity={0.28}
            scale={6}
            blur={2.4}
            far={3.5}
          />

          {interactive && (
            <OrbitControls
              enablePan={false}
              minDistance={3.6}
              maxDistance={7}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={(3 * Math.PI) / 4}
            />
          )}
        </Canvas>
      </Suspense>

      {interactive && (
        <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-paleGray bg-white/85 px-4 py-1.5 backdrop-blur-sm">
          <span className="label-micro text-[10px] text-charcoal">
            Drag to rotate • Scroll to zoom
          </span>
        </div>
      )}
    </div>
  );
}
