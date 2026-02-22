import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function ParticlesBg() {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <Particles
      init={particlesInit}
      options={{
        background: { color: "transparent" },
        particles: {
          number: { value: 60 },
          size: { value: 2 },
          color: { value: "#06b6d4" },
          move: { enable: true, speed: 0.6 },
          opacity: { value: 0.4 },
        },
      }}
      className="absolute inset-0 -z-10"
    />
  );
}
