
import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  Float,
  useGLTF,
} from "@react-three/drei";

const MODEL_URL = `${import.meta.env.BASE_URL}models/kraken-joined.glb`;

function RobotModel({ onSelect }) {
  const robot = useRef();

  const { scene } = useGLTF(MODEL_URL);
  const model = useMemo(() => scene.clone(true), [scene]);

  useFrame(({ clock }) => {
    if (robot.current) {
      robot.current.rotation.y =
        Math.sin(clock.elapsedTime * 0.25) * 0.13;
    }
  });

  return (
    <Float
      speed={1.2}
      rotationIntensity={0.08}
      floatIntensity={0.16}
    >
      <group ref={robot} position={[0, -0.25, 0]}>
        <primitive
          object={model}
          scale={3}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "auto";
          }}
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.("Drivetrain");
          }}
        />
      </group>
    </Float>
  );
}

export default function RobotScene({ onSelect }) {
  return (
    <div className="robot-canvas">
      <Canvas
        camera={{
          position: [3.8, 2.5, 4.5],
          fov: 38,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
        }}
      >
        <ambientLight intensity={0.65} />

        <directionalLight
          position={[5, 8, 5]}
          intensity={1.3}
          castShadow
        />

        <pointLight
          position={[-4, 2, -3]}
          intensity={0.65}
          color="#7AADFF"
        />

        <pointLight
          position={[0, 4, 3]}
          intensity={0.4}
          color="#ffffff"
        />

        <Suspense fallback={null}>
          <RobotModel onSelect={onSelect} />

          <ContactShadows
            position={[0, -0.04, 0]}
            opacity={0.3}
            scale={7}
            blur={2.5}
          />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={0.7}
          maxPolarAngle={1.8}
          rotateSpeed={0.65}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_URL);
