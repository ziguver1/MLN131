import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BookNavigationProps {
  onPrev: () => void;
  onNext: () => void;
  currentPage: number;
  totalPages: number;
  canPrev: boolean;
  canNext: boolean;
}

export default function BookNavigation({
  onPrev,
  onNext,
  currentPage,
  totalPages,
  canPrev,
  canNext
}: BookNavigationProps) {
  return (
    <div className="flex items-center gap-6 mt-8 justify-center select-none z-20">
      <button
        onClick={onPrev}
        disabled={!canPrev}
        className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
          canPrev
            ? 'bg-slate-900 border-slate-700 text-[#eed7a1] hover:bg-slate-800 hover:border-[#eed7a1] cursor-pointer'
            : 'bg-slate-950/45 border-slate-800/40 text-slate-600 cursor-not-allowed'
        }`}
        title="Trang trước"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="font-serif italic text-sm text-slate-400 tracking-widest bg-slate-900/60 border border-slate-800/60 px-4 py-1.5 rounded-full">
        Trang <span className="text-[#eed7a1] font-bold">{currentPage}</span> / {totalPages}
      </div>

      <button
        onClick={onNext}
        disabled={!canNext}
        className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
          canNext
            ? 'bg-slate-900 border-slate-700 text-[#eed7a1] hover:bg-slate-800 hover:border-[#eed7a1] cursor-pointer'
            : 'bg-slate-950/45 border-slate-800/40 text-slate-600 cursor-not-allowed'
        }`}
        title="Trang sau"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
