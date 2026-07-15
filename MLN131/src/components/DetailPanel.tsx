import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';
import type { HotspotNodeData } from './KnowledgeMap';

interface DetailPanelProps {
  activeNode: HotspotNodeData;
  completedNodes: string[];
  currentQuizIndex: number;
  selectedOption: number | null;
  quizState: 'idle' | 'correct' | 'wrong';
  onOptionSelect: (optionIndex: number) => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  isAllCompleted: boolean;
  totalTopics: number;
}

export default function DetailPanel({
  activeNode,
  completedNodes,
  currentQuizIndex,
  selectedOption,
  quizState,
  onOptionSelect,
  onClose,
  onPrev,
  onNext,
  isAllCompleted,
  totalTopics
}: DetailPanelProps) {
  
  // Close on ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const isCompleted = completedNodes.includes(activeNode.id);

  // Content rendering helper to ensure clean HTML structure
  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(238, 215, 161, 0.25);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(238, 215, 161, 0.55);
        }
      `}} />
      {/* 1. DESKTOP VIEW PANEL (Side-by-side Push Drawer) */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: "38%", opacity: 1 }}
        exit={{ width: 0, opacity: 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="hidden lg:flex flex-col sticky top-0 h-screen border-l border-white/10 bg-[#08080c]/95 backdrop-blur-2xl shadow-2xl overflow-hidden shrink-0 select-text"
      >
        <div className="w-full h-full flex flex-col min-w-[380px] xl:min-w-[450px]">
          {/* Header */}
          <div className="p-6 border-b border-white/5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2a2a2a] to-[#111] border border-[#eed7a1]/40 flex justify-center items-center text-[#eed7a1] shadow-[0_0_10px_rgba(238,215,161,0.2)]">
                {activeNode.icon}
              </div>
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#eed7a1] font-bold block mb-0.5">
                  {activeNode.badge.replace('\n', ' ')}
                </span>
                <h3 className="text-[24px] font-serif text-white font-black leading-tight tracking-wide">
                  {activeNode.title.replace('\n', ' ')}
                </h3>
              </div>
            </div>
            
            <button 
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
              aria-label="Close details"
            >
              ✕
            </button>
          </div>

          {/* Body Scrollable Codex (Desktop custom scrollbar) */}
          <div className="flex-1 overflow-y-auto p-8 lg:p-12 space-y-[28px] custom-scrollbar select-text">
            {/* Topic Subtitle */}
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-bold block">I. Tổng quan chủ đề</span>
              <p className="text-gray-300 text-[18px] leading-[1.8] font-light">
                {activeNode.subtitle}
              </p>
            </div>

            {/* Definition (Hero quote style) */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-bold block">II. Định nghĩa lý luận</span>
              <div className="bg-[#111116] border border-white/5 p-6 rounded-[16px] shadow-inner relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#eed7a1]" />
                <p className="text-[20px] font-serif text-white italic leading-relaxed drop-shadow-md">
                  "{activeNode.definition}"
                </p>
              </div>
            </div>

            {/* Core Explanation & keypoints */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-bold block">III. Phân tích cốt lõi</span>
              <p className="text-gray-300 text-[18px] leading-[1.8]">
                {activeNode.explanation}
              </p>
              
              <div className="bg-white/[0.02] border border-white/5 rounded-[16px] p-6 space-y-3">
                <h5 className="text-[16px] font-bold text-[#eed7a1] uppercase tracking-wider">Luận điểm quan trọng</h5>
                <ul className="space-y-2.5">
                  {activeNode.keyPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-3 text-[18px] text-gray-300 leading-relaxed">
                      <span className="text-[#eed7a1] mt-1 text-lg leading-none">✦</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sơ đồ tư duy */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-bold block">IV. Sơ đồ tư duy</span>
              <div className="w-full shadow-lg rounded-[16px] overflow-hidden">
                {activeNode.diagram}
              </div>
            </div>

            {/* Real Examples */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-bold block">V. Minh chứng thực tiễn</span>
              <div className="space-y-3">
                {activeNode.examples.map((ex, index) => (
                  <div key={index} className="p-5 rounded-[16px] bg-[#15151b] border-l-2 border-slate-500 text-[18px] leading-[1.8] text-gray-200">
                    {ex}
                  </div>
                ))}
              </div>
            </div>

            {/* Remember This */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-bold block">VI. Ghi nhớ quan trọng</span>
              <div className="p-6 rounded-[16px] bg-[#1a1510] border border-[#eed7a1]/20 text-[18px] leading-[1.8] text-yellow-100/95 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#eed7a1]/5 rounded-full blur-2xl" />
                {activeNode.rememberThis}
              </div>
            </div>

            {/* Source references */}
            <div className="space-y-1.5 pt-4 border-t border-white/5">
              <span className="text-[9px] uppercase tracking-[0.25em] text-gray-600 font-bold block">Nguồn tài liệu</span>
              <p className="text-[14px] text-gray-500 font-mono italic">
                {activeNode.references}
              </p>
            </div>

            {/* Interactive quiz */}
            <div className="pt-6 mt-6 border-t border-white/5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[14px] uppercase tracking-[0.2em] text-[#eed7a1] font-bold flex items-center gap-1.5">
                  <Award className="w-5 h-5 text-[#eed7a1]" /> Kiểm tra kiến thức
                </span>
                <span className="text-[14px] text-gray-400 font-bold uppercase tracking-wider">
                  Câu {currentQuizIndex + 1} / 3
                </span>
              </div>

              {isCompleted ? (
                <div className="p-6 rounded-[16px] bg-emerald-950/20 border border-emerald-500/30 flex flex-col items-center text-center gap-2.5">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 animate-pulse" />
                  <h5 className="text-[20px] font-bold text-white uppercase tracking-wider">Đã vượt qua thử thách!</h5>
                  <p className="text-gray-300 text-[18px] leading-[1.8] max-w-sm">
                    Bạn đã trả lời đúng toàn bộ câu hỏi và hoàn thành xuất sắc chủ đề này.
                  </p>
                </div>
              ) : (
                <div className="bg-[#101015] border border-white/5 rounded-[16px] p-6 space-y-4">
                  <h4 className="text-white text-[18px] font-bold leading-relaxed">
                    {activeNode.quiz[currentQuizIndex].question}
                  </h4>

                  <div className="space-y-2.5">
                    {activeNode.quiz[currentQuizIndex].options.map((option, idx) => {
                      const isSelected = selectedOption === idx;
                      let btnClass = 'bg-[#181822] border-white/5 text-gray-300 hover:bg-white/5 hover:text-white';
                      
                      if (isSelected) {
                        if (quizState === 'correct') {
                          btnClass = 'bg-emerald-950/40 border-emerald-500 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]';
                        } else if (quizState === 'wrong') {
                          btnClass = 'bg-rose-950/40 border-rose-500 text-rose-300 shadow-[0_0_15px_rgba(244,63,94,0.2)] animate-shake';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          onClick={() => onOptionSelect(idx)}
                          disabled={quizState !== 'idle'}
                          className={`w-full text-left p-4 rounded-xl border text-[18px] leading-[1.8] transition-all duration-300 flex items-center justify-between cursor-pointer ${btnClass}`}
                        >
                          <span>{option}</span>
                          {isSelected && quizState === 'correct' && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 ml-2" />}
                          {isSelected && quizState === 'wrong' && <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 ml-2" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer controls */}
          <div className="p-6 border-t border-white/5 bg-black/40 flex items-center justify-between shrink-0 text-gray-400 select-none text-[14px]">
            <div className="flex items-center gap-2">
              <button 
                onClick={onPrev}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer border border-white/10"
                title="Chủ đề trước"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={onNext}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-all cursor-pointer border border-white/10"
                title="Chủ đề tiếp theo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-350">
              <span>Tiến độ:</span>
              <span className="text-[#eed7a1]">{completedNodes.length} / {totalTopics}</span>
            </div>

            {isAllCompleted ? (
              <div className="flex items-center gap-1.5 text-yellow-400 font-bold uppercase animate-pulse">
                <Award className="w-4 h-4" />
                <span>Học Giả MLN</span>
              </div>
            ) : (
              <span className="font-mono text-gray-500">{activeNode.readingTime}</span>
            )}
          </div>
        </div>
      </motion.div>

      {/* 2. MOBILE VIEW PANEL (Bottom Sheet) */}
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="lg:hidden fixed bottom-0 left-0 right-0 w-full h-[75vh] bg-[#08080c] z-50 overflow-hidden flex flex-col select-text rounded-t-[24px] border-t border-white/10 shadow-[0_-8px_30px_rgba(0,0,0,0.5)]"
      >
        {/* Header (Fixed) */}
        <div className="p-5 border-b border-white/5 flex items-center justify-between bg-[#08080c]/90 backdrop-blur-md z-50 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2a2a2a] to-[#111] border border-[#eed7a1]/40 flex justify-center items-center text-[#eed7a1]">
              {activeNode.icon}
            </div>
            <div>
              <span className="text-[9px] tracking-widest uppercase text-[#eed7a1] font-bold block">
                {activeNode.badge.replace('\n', ' ')}
              </span>
              <h3 className="text-[18px] font-serif text-white font-black leading-tight tracking-wide">
                {activeNode.title.replace('\n', ' ')}
              </h3>
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-gray-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Content (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar select-text">
          {/* Subtitle */}
          <div className="space-y-1">
            <span className="text-[9px] uppercase tracking-[0.25em] text-gray-500 font-bold block">I. Tổng quan</span>
            <p className="text-gray-300 text-sm leading-relaxed">{activeNode.subtitle}</p>
          </div>

          {/* Definition */}
          <div className="space-y-2">
            <span className="text-[9px] uppercase tracking-[0.25em] text-gray-500 font-bold block">II. Định nghĩa</span>
            <div className="bg-[#111116] border border-white/5 p-5 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#eed7a1]" />
              <p className="text-base font-serif text-white italic leading-relaxed">
                "{activeNode.definition}"
              </p>
            </div>
          </div>

          {/* Keypoints */}
          <div className="space-y-3">
            <span className="text-[9px] uppercase tracking-[0.25em] text-gray-500 font-bold block">III. Phân tích</span>
            <p className="text-gray-300 text-sm leading-relaxed">{activeNode.explanation}</p>
            
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 space-y-2.5">
              <h5 className="text-xs font-bold text-[#eed7a1] uppercase tracking-wider">Luận điểm quan trọng</h5>
              <ul className="space-y-2">
                {activeNode.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-2 text-xs text-gray-300 leading-relaxed">
                    <span className="text-[#eed7a1] mt-0.5 text-sm">✦</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Diagram */}
          <div className="space-y-2">
            <span className="text-[9px] uppercase tracking-[0.25em] text-gray-500 font-bold block">IV. Sơ đồ</span>
            <div className="w-full rounded-2xl overflow-hidden">{activeNode.diagram}</div>
          </div>

          {/* Examples */}
          <div className="space-y-2">
            <span className="text-[9px] uppercase tracking-[0.25em] text-gray-500 font-bold block">V. Ví dụ</span>
            <div className="space-y-2">
              {activeNode.examples.map((ex, index) => (
                <div key={index} className="p-4 rounded-xl bg-[#15151b] border-l border-slate-500 text-xs text-gray-200">
                  {ex}
                </div>
              ))}
            </div>
          </div>

          {/* Remember */}
          <div className="space-y-2">
            <span className="text-[9px] uppercase tracking-[0.25em] text-gray-500 font-bold block">VI. Ghi nhớ</span>
            <div className="p-4 rounded-2xl bg-[#1a1510] border border-[#eed7a1]/20 text-xs text-yellow-100/95 leading-relaxed">
              {activeNode.rememberThis}
            </div>
          </div>

          {/* Quiz */}
          <div className="pt-5 border-t border-white/5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-[#eed7a1] font-bold">Kiểm tra kiến thức</span>
              <span className="text-xs text-gray-400 font-mono">Câu {currentQuizIndex + 1} / 3</span>
            </div>

            {isCompleted ? (
              <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 flex flex-col items-center text-center gap-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                <h5 className="text-sm font-bold text-white uppercase tracking-wider">Đã hoàn thành!</h5>
              </div>
            ) : (
              <div className="bg-[#101015] border border-white/5 rounded-2xl p-4 space-y-3">
                <h4 className="text-white text-xs font-bold leading-relaxed">
                  {activeNode.quiz[currentQuizIndex].question}
                </h4>

                <div className="space-y-2">
                  {activeNode.quiz[currentQuizIndex].options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    let btnClass = 'bg-[#181822] border-white/5 text-gray-300';
                    
                    if (isSelected) {
                      if (quizState === 'correct') {
                        btnClass = 'bg-emerald-950/40 border-emerald-500 text-emerald-300';
                      } else if (quizState === 'wrong') {
                        btnClass = 'bg-rose-950/40 border-rose-500 text-rose-300';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => onOptionSelect(idx)}
                        disabled={quizState !== 'idle'}
                        className={`w-full text-left p-3 rounded-lg border text-xs leading-snug flex items-center justify-between ${btnClass}`}
                      >
                        <span>{option}</span>
                        {isSelected && quizState === 'correct' && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 ml-2" />}
                        {isSelected && quizState === 'wrong' && <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 ml-2" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer controls (Fixed) */}
        <div className="p-4 border-t border-white/5 bg-[#08080c]/90 backdrop-blur-md flex items-center justify-between shrink-0 text-xs text-gray-400 select-none">
          <div className="flex items-center gap-2">
            <button onClick={onPrev} className="p-2 rounded-lg bg-white/5 text-white border border-white/10"><ChevronLeft className="w-4 h-4" /></button>
            <button onClick={onNext} className="p-2 rounded-lg bg-white/5 text-white border border-white/10"><ChevronRight className="w-4 h-4" /></button>
          </div>
          <span className="font-bold text-[#eed7a1]">{completedNodes.length} / {totalTopics} Hoàn thành</span>
          <span className="text-[10px] text-gray-500 font-mono">{activeNode.readingTime}</span>
        </div>
      </motion.div>
    </>
  );
}
