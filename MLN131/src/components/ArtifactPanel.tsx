import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, X } from 'lucide-react';
import type { Artifact } from '../data/artifact';

interface ArtifactPanelProps {
  artifact: Artifact | null;
  onClose: () => void;
}

export default function ArtifactPanel({ artifact, onClose }: ArtifactPanelProps) {
  const getGlowClass = (category: string) => {
    switch (category) {
      case 'Tín ngưỡng':
        return 'border-yellow-500/30 shadow-[0_0_35px_rgba(234,179,8,0.15)]';
      case 'Mê tín':
        return 'border-orange-500/30 shadow-[0_0_35px_rgba(249,115,22,0.15)]';
      case 'Mê tín dị đoan':
        return 'border-purple-500/30 shadow-[0_0_40px_rgba(168,85,247,0.2)]';
      default:
        return 'border-indigo-500/30 shadow-[0_0_35px_rgba(99,102,241,0.15)]';
    }
  };

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'Tín ngưỡng':
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'Mê tín':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'Mê tín dị đoan':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default:
        return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
    }
  };

  return (
    <AnimatePresence>
      {artifact && (
        <motion.div
          initial={{ x: 500, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 500, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className={`fixed right-6 top-1/2 -translate-y-1/2 w-[440px] h-[85vh] rounded-[24px] bg-[#090b11]/92 backdrop-blur-xl border border-white/10 z-[100] shadow-[0_10px_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden select-text ${getGlowClass(
            artifact.category
          )}`}
        >
          {/* Header */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between shrink-0 select-none">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                Case #{artifact.id < 10 ? `0${artifact.id}` : artifact.id}
              </span>
              <span
                className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getCategoryBadgeClass(
                  artifact.category
                )}`}
              >
                {artifact.category}
              </span>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-thin select-text">
            {/* Visual Icon Illustration */}
            <div className="flex justify-center py-4 bg-slate-950/45 rounded-2xl border border-white/5 shadow-inner">
              <img
                src={`/images/${artifact.id}.png`}
                alt={artifact.title}
                className="max-w-[130px] max-h-[130px] object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
              />
            </div>

            {/* Title */}
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#eed7a1] uppercase block mb-1">
                Tên hiện tượng
              </span>
              <h3 className="text-2xl font-serif text-white font-black leading-tight tracking-wide">
                {artifact.title}
              </h3>
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase block">
                Mô tả thực tế
              </span>
              <p className="text-gray-300 text-[15px] leading-relaxed font-light">
                {artifact.description}
              </p>
            </div>

            {/* Analysis */}
            <div className="space-y-2.5 pt-4 border-t border-white/5">
              <div className="flex items-center gap-2">
                {artifact.category === 'Tín ngưỡng' ? (
                  <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-orange-400 shrink-0" />
                )}
                <span className="text-[10px] font-bold tracking-[0.2em] text-slate-300 uppercase">
                  Kết luận &amp; Phân tích học thuật
                </span>
              </div>
              <p className="text-gray-300 text-[15px] leading-relaxed font-light p-4 rounded-xl bg-white/[0.02] border border-white/5">
                {artifact.analysis}
              </p>
            </div>
          </div>
          
          <style dangerouslySetInnerHTML={{__html: `
            .scrollbar-thin::-webkit-scrollbar {
              width: 5px;
            }
            .scrollbar-thin::-webkit-scrollbar-track {
              background: transparent;
            }
            .scrollbar-thin::-webkit-scrollbar-thumb {
              background: rgba(238, 215, 161, 0.2);
              border-radius: 4px;
            }
            .scrollbar-thin::-webkit-scrollbar-thumb:hover {
              background: rgba(238, 215, 161, 0.5);
            }
          `}} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
