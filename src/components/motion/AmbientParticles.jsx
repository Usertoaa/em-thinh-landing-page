import { motion } from "framer-motion";

const particles = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  size: 2 + (index % 5) * 1.5,
  left: (index * 17) % 100,
  top: (index * 13) % 100,
  duration: 12 + (index % 8),
  drift: (index % 2 === 0 ? 12 : -12),
}));

function AmbientParticles() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">

      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white/10"

          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.left}%`,
            top: `${particle.top}%`,
          }}

          animate={{
            y: [0, -30, 0],
            x: [0, particle.drift, 0],
            opacity: [0.15, 0.4, 0.15],
            scale: [1, 1.2, 1],
          }}

          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

    </div>
  );
}

export default AmbientParticles;