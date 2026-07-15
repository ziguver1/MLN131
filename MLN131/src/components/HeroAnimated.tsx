import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import contentData from '../data/content.json';
import { IMAGES } from '../config/assets';
import { CinematicAtmosphere } from './CinematicAtmosphere';

export default function HeroAnimated() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-start">
      
      {/* Layer 1: Background Image with Ken Burns Effect & Image Clarity Filters */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{
          duration: 20,
          ease: "linear",
          repeat: Infinity,
          repeatType: "reverse"
        }}
        style={{ backgroundImage: `url(${IMAGES.hero.heroNew})` }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none select-none z-0 contrast-125 brightness-110 saturate-110"
      />

      {/* Layer 2: Vignette Overlay (Sáng ở trung tâm, tối dần về 4 góc) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,rgba(0,0,0,0.8)_100%)] pointer-events-none z-10" />

      {/* Layer 3: Cinematic Atmosphere (Volumetric Smoke & Dust in central Ray) */}
      <CinematicAtmosphere />

      {/* Layer 4: Kinetic Typography - Left-Aligned to protect central object space */}
      <motion.div 
        className="absolute left-6 md:left-16 lg:left-32 top-1/2 -translate-y-1/2 max-w-xl lg:max-w-2xl z-20 flex flex-col items-start text-left pointer-events-auto select-text"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.3, delayChildren: 0.5 }
          }
        }}
      >
        {/* Tagline */}
        <motion.span
          variants={{ 
            hidden: { opacity: 0, x: -30 }, 
            visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } } 
          }}
          className="px-4 py-1.5 border border-white/20 rounded-full text-xs font-semibold tracking-widest text-[#eed7a1] uppercase mb-6 bg-black/20 backdrop-blur-sm"
        >
          Nghiên cứu lý luận
        </motion.span>

        {/* Tiêu đề */}
        <motion.h1
          variants={{ 
            hidden: { opacity: 0, x: -30 }, 
            visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } } 
          }}
          className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight drop-shadow-2xl uppercase"
        >
          TÔN GIÁO TRONG THỜI KỲ <br/>
          <span className="text-[#ffedc4]">QUÁ ĐỘ LÊN CNXH</span>
        </motion.h1>

        {/* Mô tả có viền trái tạo điểm nhấn */}
        <motion.p
          variants={{ 
            hidden: { opacity: 0, x: -30 }, 
            visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } } 
          }}
          className="mt-8 text-lg text-gray-300 leading-relaxed border-l-2 border-[#eed7a1]/50 pl-5"
        >
          {contentData.hero.subtitle}
        </motion.p>
      </motion.div>

      {/* Layer 5: Interactive Bottom Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer text-slate-500 hover:text-white transition-colors"
        onClick={() => {
          const target = document.getElementById('concepts');
          target?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase">Cuộn để khám phá</span>
        <ChevronDown className="w-5 h-5 text-indigo-400/80" />
      </motion.div>

      {/* Lớp Gradient xóa viền đáy của Hero */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#05070f] to-transparent z-30 pointer-events-none" />

    </section>
  );
}
