import { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  useGLTF,
  Environment,
  ContactShadows,
  Html,
  Center,
} from '@react-three/drei';
import PropTypes from 'prop-types';
import { hasWebGL } from '../../utils/webglSupport';
import ProductGallery from './ProductGallery';

/* ── Inner model component ──────────────────── */
function Model({ url }) {
  const { scene } = useGLTF(url);
  return <Center><primitive object={scene} /></Center>;
}

Model.propTypes = { url: PropTypes.string.isRequired };

/* ── Loading fallback inside canvas ────────── */
function ModelLoader() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-full border-2 border-[var(--brand)]/30 border-t-[var(--brand)] animate-spin" />
        <span className="text-xs text-[var(--text-muted)] font-medium whitespace-nowrap">
          Loading 3D model…
        </span>
      </div>
    </Html>
  );
}

/* ── OrbitControls with auto-rotate pause ───── */
function AutoRotateControls() {
  const controlsRef = useRef();
  const [autoRotate, setAutoRotate] = useState(true);
  const timerRef = useRef(null);

  const pauseRotation = () => {
    setAutoRotate(false);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAutoRotate(true), 2000);
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.05}
      autoRotate={autoRotate}
      autoRotateSpeed={0.8}
      minDistance={1.5}
      maxDistance={8}
      enablePan={true}
      onStart={pauseRotation}
    />
  );
}

/**
 * Reusable interactive 3D product viewer.
 * Swapping a real model in is a one-line change: just update `modelUrl`.
 *
 * @param {string}   props.modelUrl      - URL to .glb/.gltf file
 * @param {string[]} props.fallbackImages - Image URLs if WebGL not available
 * @param {string}   props.productName   - Used for aria-label
 */
export default function ProductViewer3D({ modelUrl, fallbackImages = [], productName = 'Product' }) {
  const [webglOk] = useState(() => hasWebGL());
  const [loadError, setLoadError] = useState(false);

  // Pre-warm the GLTF loader cache
  useEffect(() => {
    if (webglOk && modelUrl) {
      useGLTF.preload(modelUrl);
    }
  }, [modelUrl, webglOk]);

  if (!webglOk || loadError) {
    return (
      <div className="rounded-2xl overflow-hidden">
        <ProductGallery images={fallbackImages} productName={productName} />
        {!webglOk && (
          <p className="text-center text-xs text-[var(--text-muted)] mt-2">
            3D viewer requires WebGL — showing image gallery instead.
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[var(--bg-surface-2)] border border-[var(--border)]"
      role="img"
      aria-label={`Interactive 3D view of ${productName}`}
    >
      {/* Hint overlay */}
      <div className="absolute top-3 left-3 z-10 flex gap-2 flex-wrap pointer-events-none">
        <span className="text-[10px] bg-[var(--glass-bg)] backdrop-blur-sm text-[var(--text-muted)] px-2 py-1 rounded-full border border-[var(--glass-border)]">
          🖱 Drag to rotate
        </span>
        <span className="text-[10px] bg-[var(--glass-bg)] backdrop-blur-sm text-[var(--text-muted)] px-2 py-1 rounded-full border border-[var(--glass-border)]">
          📌 Scroll to zoom
        </span>
      </div>

      {/* 3D Badge */}
      <div className="absolute top-3 right-3 z-10">
        <span className="text-[10px] font-bold bg-[var(--brand)] text-white px-2 py-1 rounded-full shadow-[var(--shadow-brand)]">
          3D VIEW
        </span>
      </div>

      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        shadows
        gl={{ antialias: true, alpha: false }}
        onError={() => setLoadError(true)}
        className="w-full h-full"
      >
        {/* Studio Lighting */}
        <ambientLight intensity={0.4} />
        {/* Key light */}
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.4}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        {/* Fill light */}
        <directionalLight position={[-3, 2, -5]} intensity={0.6} color="#b4c6fc" />
        {/* Rim light */}
        <pointLight position={[0, 10, -8]} intensity={0.8} color="#b090ff" />

        {/* Environment for reflections */}
        <Environment preset="studio" />

        {/* Ground shadow */}
        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.4}
          blur={2}
          far={10}
          resolution={256}
        />

        {/* Model with loading fallback */}
        <Suspense fallback={<ModelLoader />}>
          <Model url={modelUrl} />
        </Suspense>

        <AutoRotateControls />
      </Canvas>
    </div>
  );
}

ProductViewer3D.propTypes = {
  modelUrl: PropTypes.string.isRequired,
  fallbackImages: PropTypes.arrayOf(PropTypes.string),
  productName: PropTypes.string,
};
