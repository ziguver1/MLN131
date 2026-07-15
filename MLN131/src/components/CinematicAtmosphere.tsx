import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  startX: number;
  size: number;
  blur: string;
  duration: number;
  delay: number;
  swayX: number[];
}

export const CinematicAtmosphere = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Sinh ra 50 hạt bụi
    const newParticles = Array.from({ length: 50 }).map((_, i) => {
      const isForeground = i < 15;
      return {
        id: i,
        // ÉP BUỘC bụi chỉ sinh ra ở giữa màn hình (width 35% đến 65%)
        startX: Math.random() * 30 + 35, 
        size: isForeground ? Math.random() * 5 + 3 : Math.random() * 2 + 1,
        blur: isForeground ? 'blur-[3px]' : 'blur-[1px]',
        duration: Math.random() * 20 + 20, 
        delay: Math.random() * -40, 
        // Sway animation path with subtle offsets
        swayX: [0, Math.random() * 40 - 20, Math.random() * 40 - 20]
      };
    });
    setParticles(newParticles);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      
      {/* TẦNG 1: VOLUMETRIC FOG (NHỐT VÀO CỘT SÁNG GIỮA) */}
      <div className="absolute inset-0 flex justify-center items-center mix-blend-color-dodge">
        {/* Luồng khói 1 - Cột dọc ở giữa */}
        <motion.div
          className="absolute top-0 w-[25vw] h-[100vh] bg-[#ffeaaf] blur-[80px]"
          animate={{
            opacity: [0.1, 0.25, 0.1], // Tăng opacity để khói hiển thị rõ nét hơn
            scaleX: [1, 1.2, 1],
            x: ['-2vw', '2vw', '-2vw'],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        
        {/* Luồng khói 2 - Dạt nhẹ */}
        <motion.div
          className="absolute top-1/4 w-[35vw] h-[80vh] bg-[#eed7a1] blur-[100px]"
          animate={{
            opacity: [0.08, 0.18, 0.08], // Tăng opacity để luồng khói phụ rõ nét hơn
            scaleX: [1.1, 0.9, 1.1],
            x: ['2vw', '-3vw', '2vw'],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: -5 }}
        />
      </div>

      {/* TẦNG 2: HẠT BỤI (GOD-RAY DUST) */}
      <div className="absolute inset-0 mix-blend-color-dodge">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className={`absolute rounded-full bg-[#ffeaaf] shadow-[0_0_10px_rgba(255,234,175,0.8)] ${p.blur}`}
            style={{
              width: p.size,
              height: p.size,
              left: `${p.startX}%`,
              top: '100%',
            }}
            animate={{
              y: ['0vh', '-120vh'],
              x: p.swayX, // Lắc nhẹ biên độ nhỏ
              opacity: [0, 0.6, 0.9, 0.6, 0], 
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: p.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
};
