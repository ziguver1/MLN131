import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { IMAGES } from '../config/assets';

export interface HotspotNodeData {
  id: string;
  title: string;
  badge: string;
  subtitle: string;
  teaser: string;
  content: string;
  quote?: string;
  author?: string;
  icon: React.ReactNode;
  x: string;
  y: string;
  delay: number;
  readingTime: string;
  definition: string;
  explanation: string;
  keyPoints: string[];
  examples: string[];
  diagram: React.ReactNode;
  rememberThis: string;
  references: string;
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
  }[];
}

const HotspotNode = ({ title, teaser, icon, delay, isCompleted, isActive, onClick }: {
  title: string;
  teaser: string;
  icon: React.ReactNode;
  delay: number;
  isCompleted: boolean;
  isActive: boolean;
  onClick: () => void;
}) => (
  <motion.div 
    className={`relative flex items-center gap-4 cursor-pointer group p-4 pr-6 rounded-2xl border transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] min-w-[240px] md:min-w-[260px] max-w-[320px] ${
      isActive 
        ? 'bg-[#eed7a1]/10 border-[#eed7a1] shadow-[0_0_20px_rgba(238,215,161,0.25)]' 
        : 'bg-[#0a0a0a]/65 backdrop-blur-md border-white/10 hover:border-[#eed7a1]/50 hover:bg-[#1a1a1a]/85'
    }`}
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay: delay }}
    onClick={onClick}
    whileHover={{ scale: 1.05 }}
  >
    {/* Icon Box - Cục phát sáng bên trái */}
    <div className="relative flex justify-center items-center w-12 h-12 shrink-0">
      {/* Ripple Effect */}
      <motion.div 
        className={`absolute w-full h-full rounded-full blur-sm ${
          isActive ? 'bg-[#eed7a1]/40' : 'bg-[#eed7a1]/20'
        }`}
        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      {/* Vỏ Icon */}
      <div className={`relative w-10 h-10 rounded-full bg-gradient-to-br from-[#2a2a2a] to-[#111] border flex justify-center items-center transition-colors z-10 ${
        isActive || isCompleted ? 'border-[#eed7a1] text-[#eed7a1]' : 'border-gray-600 text-gray-400 group-hover:border-[#eed7a1]'
      }`}>
        {isCompleted ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : icon}
      </div>
    </div>

    {/* Text Content - Bên phải */}
    <div className="flex flex-col justify-center select-none text-left">
      <h4 className={`text-sm lg:text-base font-bold tracking-wide uppercase transition-colors leading-tight ${
        isActive ? 'text-[#eed7a1]' : 'text-gray-200 group-hover:text-[#eed7a1]'
      }`}>
        {title.split('\n').map((line, i) => (
          <span key={i} className="block">{line}</span>
        ))}
      </h4>
      <p className="text-[10px] lg:text-xs text-gray-450 mt-1 font-medium leading-tight max-w-[150px]">
        {teaser}
      </p>
    </div>
  </motion.div>
);

interface KnowledgeMapProps {
  activeNodeId: string | null;
  completedNodes: string[];
  onNodeClick: (nodeId: string) => void;
  items: HotspotNodeData[];
}

export default function KnowledgeMap({ activeNodeId, completedNodes, onNodeClick, items }: KnowledgeMapProps) {
  return (
    <div className="relative w-full max-w-4xl h-[600px] mx-auto z-10 flex items-center justify-center">
      {/* Lớp SVG Dây nối (Constellation Lines) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        {items.map(item => {
          const isActive = activeNodeId === item.id;
          return (
            <motion.line 
              key={item.id}
              x1="50%" 
              y1="50%" 
              x2={item.x} 
              y2={item.y} 
              stroke={isActive ? "#eed7a1" : "#eed7a1"} 
              strokeWidth={isActive ? 2.5 : 1.2} 
              strokeDasharray={isActive ? "none" : "4 4"}
              animate={{
                opacity: isActive ? 1 : 0.25,
              }}
              className={isActive ? "filter drop-shadow-[0_0_8px_rgba(238,215,161,0.8)]" : ""}
              transition={{ duration: 0.5 }}
            />
          );
        })}
      </svg>

      {/* TRUNG TÂM: TRỐNG ĐỒNG (Đã tách nền chuẩn) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none flex justify-center items-center">
        {/* Hiệu ứng Glow tỏa ra sau lưng trống */}
        <motion.div 
          className="absolute w-64 h-64 bg-[#eed7a1] rounded-full blur-[100px]"
          animate={{ 
            scale: activeNodeId ? [1, 1.3, 1] : [1, 1.2, 1], 
            opacity: activeNodeId ? [0.15, 0.35, 0.15] : [0.1, 0.2, 0.1] 
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Ảnh Trống đồng (Lơ lửng & Tự quay nhẹ) */}
        <motion.img 
          src={IMAGES.hero.mid} 
          alt="Core Drum"
          className="relative w-64 md:w-80 lg:w-[350px] drop-shadow-2xl z-20 mix-blend-screen"
          animate={{ 
            y: [-12, 12, -12],
            scale: activeNodeId ? 1.12 : 1,
            rotate: activeNodeId ? 25 : 0
          }}
          transition={{ 
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            scale: { duration: 0.8, ease: "easeOut" },
            rotate: { duration: 1.5, ease: "easeOut" }
          }}
        />
      </div>

      {/* CÁC NÚT BẤM (HOTSPOTS) - Định vị chuẩn theo % để luôn bám sát đầu dây SVG */}
      {items.map(item => (
        <div 
          key={item.id}
          style={{ left: item.x, top: item.y }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-30"
        >
          <HotspotNode 
            title={item.badge} 
            teaser={item.teaser}
            icon={item.icon}
            delay={item.delay} 
            isCompleted={completedNodes.includes(item.id)}
            isActive={activeNodeId === item.id}
            onClick={() => onNodeClick(item.id)} 
          />
        </div>
      ))}
    </div>
  );
}
