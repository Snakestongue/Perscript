
import { Suspense, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Bounds,
  Center,
  Environment,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./MotorShowcase.css";

gsap.registerPlugin(ScrollTrigger);

const MODEL_URL = `${import.meta.env.BASE_URL}models/kraken-joined.glb`;

const chapters = [
  {
    eyebrow: "01 / THE HARDWARE",
    title: "Meet the Kraken X60.",
    description:
      "A closer look at the hardware powering modern FRC robots.",
  },
  {
    eyebrow: "02 / THE DETAILS",
    title: "Engineering, in motion.",
    description:
      "Explore the motor from every angle. Drag to rotate and inspect the model.",
  },
  {
    eyebrow: "03 / THE SOFTWARE",
    title: "Hardware is only half the story.",
    description:
      "Control your motor with Phoenix 6 and bring your robot to life.",
  },
];

function MotorModel({ progress }) {
  const { scene } = useGLTF(MODEL_URL);
  const model = useMemo(() => scene.clone(true), [scene]);
  const group = useRef();
  const { camera } = useThree();

  useFrame((state, delta) => {
    const p = progress.current;

    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.y +=
        (p * Math.PI * 1.15 - group.current.rotation.y) *
        Math.min(delta * 0.45, 1);

      group.current.rotation.x =
        Math.sin(p * Math.PI) * 0.12;
    }

    if (camera.isPerspectiveCamera) {
      const targetZoom = 1 + p * 0.35;
      camera.zoom +=
        (targetZoom - camera.zoom) * Math.min(delta * 2, 1);
      camera.updateProjectionMatrix();
    }
  });

  return (
    <group ref={group}>
      <Center>
        <primitive object={model} scale={6} />
      </Center>
    </group>
  );
}

function MotorScene({ progress }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 38 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.35} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={1.0}
      />

      <directionalLight
        position={[-4, -2, -3]}
        intensity={0.8}
        color="#7AADFF"
      />

      <pointLight
        position={[0, 3, 4]}
        intensity={0.25}
        color="#ffffff"
      />

      <pointLight
        position={[0, 3, 4]}
        intensity={0.5}
        color="#ffffff"
      />

      {/* <Environment preset="studio" /> */}

      <Suspense fallback={null}>
        <Bounds fit clip margin={1.15}>
          <MotorModel progress={progress} />
        </Bounds>
      </Suspense>

      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={2}
        maxDistance={8}
        minPolarAngle={Math.PI * 0.2}
        maxPolarAngle={Math.PI * 0.8}
        rotateSpeed={0.7}
      />
    </Canvas>
  );
}

export default function MotorShowcase() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const progress = useRef(0);

  const [chapter, setChapter] = useState(0);
  const [showCode, setShowCode] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;

    if (!section || !stage) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "+=2400",
      pin: stage,
      scrub: 1,

      onUpdate: (self) => {
        const p = self.progress;
        progress.current = p;

        const nextChapter =
          p < 0.34 ? 0 : p < 0.68 ? 1 : 2;

        setChapter((current) =>
          current === nextChapter ? current : nextChapter
        );

        setShowCode(p > 0.68);
      },
    });

    return () => trigger.kill();
  }, []);

  const resetView = () => {
    progress.current = 0;

    ScrollTrigger.getAll().forEach((trigger) => {
      if (trigger.trigger === sectionRef.current) {
        trigger.scroll(0);
      }
    });
  };

  return (
    <section className="motor-showcase" ref={sectionRef}>
      <div className="motor-stage" ref={stageRef}>
        <div className="motor-grid" />

        <div className="motor-topbar">
          <span className="motor-brand">
            PERSCRIPT <span>/ HARDWARE LAB</span>
          </span>

          <span className="motor-index">
            PRODUCT STUDY — 001
          </span>
        </div>

        <div className="motor-copy" key={chapter}>
          <span className="motor-eyebrow">
            {chapters[chapter].eyebrow}
          </span>

          <h2>{chapters[chapter].title}</h2>

          <p>{chapters[chapter].description}</p>
        </div>

        <div className="motor-canvas">
          <MotorScene progress={progress} />
        </div>

        <div className="motor-model-label">
          <span className="motor-label-line" />
          <span>KRAKEN X60</span>
          <span className="motor-label-sub">
            BRUSHLESS MOTOR
          </span>
        </div>

        {showCode && (
          <div className="motor-code-panel">
            <div className="motor-code-header">
              <span>PHOENIX 6 / JAVA</span>
              <span>Motor.java</span>
            </div>

            <pre>
              <code>{`TalonFX motor = new TalonFX(1);

// Set motor output
motor.setControl(
    new DutyCycleOut(0.25)
);`}</code>
            </pre>

            <div className="motor-code-footer">
              <span className="motor-status-dot" />
              READY TO CONTROL
            </div>
          </div>
        )}

        <div className="motor-bottom">
          <button className="motor-reset" onClick={resetView}>
            <span>↺</span> RESTART EXPERIENCE
          </button>

          <div className="motor-scroll-indicator">
            <span>SCROLL TO EXPLORE</span>

            <div className="motor-scroll-line">
              <div
                className="motor-scroll-progress"
                style={{
                  transform: `scaleX(${progress.current})`,
                }}
              />
            </div>
          </div>

          <span className="motor-counter">
            0{chapter + 1} <span>/ 03</span>
          </span>
        </div>
      </div>
    </section>
  );
}

useGLTF.preload(MODEL_URL);
