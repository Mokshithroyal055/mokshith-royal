import { Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

// Loaded lazily in the browser only (see futurastic-hero-section.tsx).
export default function AuroraStars({ still = false }: { still?: boolean }) {
  return (
    <Canvas>
      <Stars radius={50} count={2500} factor={4} fade speed={still ? 0 : 2} />
    </Canvas>
  );
}
