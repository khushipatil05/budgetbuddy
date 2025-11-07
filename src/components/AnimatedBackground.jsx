import { motion } from 'framer-motion';

// Component for animated background with gradients and floating particles
function AnimatedBackground() {
  // Array of particle positions (randomized for variety)
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100, // Random horizontal position (0-100%)
    y: Math.random() * 100, // Random vertical position (0-100%)
    delay: Math.random() * 5, // Random delay for staggered animation
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#1B1B1B] via-[#2A2A2A] to-[#1F1F1F]"
        animate={{
          background: [
            'linear-gradient(45deg, #1B1B1B, #2A2A2A, #1F1F1F)',
            'linear-gradient(135deg, #FF6B35, #F7931E, #06FFA5)',
            'linear-gradient(225deg, #00B4D8, #FFD23F, #FF6B35)',
            'linear-gradient(315deg, #1B1B1B, #2A2A2A, #1F1F1F)',
          ],
        }}
        transition={{
          duration: 10, // Slow cycle every 10 seconds
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          filter: 'blur(50px)', // Soft blur for dreamy effect
          opacity: 0.3, // Subtle overlay
        }}
      />

      {/* Floating Particles (Dots) */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-2 h-2 bg-orange-400 rounded-full shadow-lg"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            filter: 'blur(1px) drop-shadow(0 0 5px rgba(255, 107, 53, 0.8))', // Glow effect
          }}
          animate={{
            y: [0, -20, 0], // Float up and down
            opacity: [0, 1, 0], // Fade in/out
            scale: [0.5, 1, 0.5], // Pulse size
          }}
          transition={{
            duration: 4, // 4-second loop per particle
            repeat: Infinity,
            delay: particle.delay, // Staggered start
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export default AnimatedBackground;