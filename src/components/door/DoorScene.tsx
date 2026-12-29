import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import * as THREE from "three";

import type { Door } from "@/lib/doors";

import { DoorModel } from "./DoorModel";

const SPIN_SPEED = 26;

export interface DoorSceneProps {
  door: Door;
  open: boolean;
  zoom: boolean;
  spinning: boolean;
  visible: boolean;
  /** Current turn in degrees, shared with the slider without re-rendering. */
  angle: RefObject<number>;
  onAngle: (degrees: number) => void;
  onReady: () => void;
}

function Turntable({
  door,
  open,
  zoom,
  spinning,
  angle,
  onAngle,
  onReady,
}: Omit<DoorSceneProps, "visible">) {
  const group = useRef<THREE.Group>(null);
  const ready = useRef(false);
  const camera = useThree((state) => state.camera);
  const aspect = useThree((state) => state.viewport.aspect);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (spinning) angle.current = (angle.current + SPIN_SPEED * delta) % 360;
    if (group.current) group.current.rotation.y = THREE.MathUtils.degToRad(angle.current);
    onAngle(angle.current);

    const distance = (zoom ? 3.3 : 5.6) * Math.max(1, 0.62 / aspect);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, distance, 5, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, zoom ? 1.35 : 1.65, 5, delta);
    camera.lookAt(0, 1.18, 0);

    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });

  return (
    <group ref={group}>
      <DoorModel key={door.id} door={door} open={open} />
      <mesh position-y={-0.05} receiveShadow>
        <cylinderGeometry args={[1.05, 1.05, 0.09, 96]} />
        <meshStandardMaterial color="#2a2420" roughness={0.45} metalness={0.2} />
      </mesh>
      <mesh position-y={-0.012} rotation-x={Math.PI / 2}>
        <torusGeometry args={[1.05, 0.008, 12, 128]} />
        <meshStandardMaterial color="#d3a546" roughness={0.25} metalness={1} />
      </mesh>
    </group>
  );
}

export default function DoorScene({ visible, ...turntable }: DoorSceneProps) {
  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 1.75]}
      frameloop={visible ? "always" : "never"}
      camera={{ fov: 32, near: 0.5, far: 30, position: [0, 1.65, 6.2] }}
      gl={{
        alpha: true,
        antialias: true,
        toneMapping: THREE.NeutralToneMapping,
        toneMappingExposure: 0.74,
      }}
      style={{ touchAction: "pan-y" }}
    >
      <Environment resolution={256} environmentIntensity={1.5}>
        <Lightformer
          intensity={2.4}
          position={[0, 5, 2]}
          rotation-x={Math.PI / 2}
          scale={[8, 5, 1]}
          color="#fff8f0"
        />
        <Lightformer
          intensity={3}
          position={[-5, 2, 3]}
          rotation-y={Math.PI / 3}
          scale={[1.6, 5, 1]}
          color="#ffffff"
        />
        <Lightformer
          intensity={1.8}
          position={[5, 2, 2]}
          rotation-y={-Math.PI / 3}
          scale={[1.2, 5, 1]}
          color="#ffe6c8"
        />
        <Lightformer
          intensity={0.7}
          position={[0, 1.5, 7]}
          rotation-y={Math.PI}
          scale={[9, 4, 1]}
          color="#ffffff"
        />
      </Environment>
      <directionalLight
        position={[-2.6, 4.6, 4.2]}
        intensity={2.6}
        color="#fffaf2"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-normalBias={0.02}
        shadow-camera-left={-2.4}
        shadow-camera-right={2.4}
        shadow-camera-top={2.8}
        shadow-camera-bottom={-2.4}
        shadow-camera-far={14}
      />
      <hemisphereLight args={["#ffffff", "#8a7a6c", 1.1]} />
      <directionalLight position={[4.5, 2.4, 3.6]} intensity={1.3} color="#fff1e0" />
      <Turntable {...turntable} />
      <ContactShadows
        position={[0, -0.1, 0]}
        scale={5}
        blur={2.4}
        opacity={0.6}
        far={1.5}
        frames={1}
      />
    </Canvas>
  );
}
