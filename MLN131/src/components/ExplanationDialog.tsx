import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle } from 'lucide-react';

export interface ExplanationCase {
  id: number;
  title: string;
  icon: string;
  text: string;
  type: 'Tín ngưỡng' | 'Mê tín' | 'Mê tín dị đoan';
  exp: string;
}

interface ExplanationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  currentCase: ExplanationCase | null;
}

export default function ExplanationDialog({ isOpen, onClose, currentCase }: ExplanationDialogProps) {
  if (!currentCase) return null;

  // Badge Color logic: "Tín ngưỡng" -> Xanh lá nhạt, "Mê tín" -> Vàng/Cam, "Mê tín dị đoan" -> Tím
  const getBadgeStyles = (type: string) => {
    switch (type) {
      case 'Tín ngưỡng':
        return 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5';
      case 'Mê tín':
        return 'text-amber-400 border-amber-500/20 bg-amber-500/5';
      case 'Mê tín dị đoan':
        return 'text-purple-400 border-purple-500/20 bg-purple-500/5';
      default:
        return 'text-slate-400 border-slate-500/20 bg-slate-500/5';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 w-full h-full flex items-center justify-center z-50 p-4 sm:p-6 overflow-hidden">
          {/* Overlay background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 w-full h-full bg-black/75 backdrop-blur-md pointer-events-auto"
          />

          {/* Main Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-lg rounded-2xl bg-[#11131a] border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden z-10"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between shrink-0 select-none">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-bold">
                  CASE #{currentCase.id < 10 ? `0${currentCase.id}` : currentCase.id}
                </span>
                <span
                  className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getBadgeStyles(
                    currentCase.type
                  )}`}
                >
                  {currentCase.type}
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin select-text max-h-[70vh]">
              {/* Icon Banner */}
              <div className="aspect-[2/1] w-full rounded-xl bg-gradient-to-br from-[#1b1e29] to-[#0c0d12] border border-white/5 flex items-center justify-center shadow-inner">
                <span className="text-6xl select-none">{currentCase.icon}</span>
              </div>

              {/* Title */}
              <div className="space-y-1">
                <span className="text-[9px] font-bold tracking-[0.2em] text-[#bda871] uppercase block">
                  Tên hiện tượng
                </span>
                <h3 className="text-2xl font-serif text-white font-bold leading-tight tracking-wide">
                  {currentCase.title}
                </h3>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <span className="text-[9px] font-bold tracking-[0.2em] text-slate-500 uppercase block">
                  Mô tả thực tế
                </span>
                <div className="text-gray-300 text-sm leading-relaxed font-light">
                  <span className="box-decoration-clone bg-indigo-500/20 text-indigo-100 leading-loose px-2 py-1 rounded">
                    {currentCase.text}
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-white/5 pt-1" />

              {/* Scholarly Analysis */}
              <div className="p-4 rounded-xl bg-[#161821] border border-white/5 space-y-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                  <span className="text-[9px] font-bold tracking-[0.2em] text-slate-300 uppercase">
                    Kết luận &amp; Phân tích học thuật
                  </span>
                </div>
                <p className="text-gray-300 text-[13px] leading-relaxed font-light text-justify">
                  {currentCase.exp}
                </p>
              </div>
            </div>

            {/* Footer Action Button */}
            <div className="p-6 border-t border-white/5 shrink-0 select-none bg-[#0e1016]/40">
              <button
                onClick={onClose}
                className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-600/25 cursor-pointer"
              >
                <span>Tiếp tục</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
