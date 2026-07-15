import { useScrollPosition } from './hooks/useScrollPosition';
import HeroAnimated from './components/HeroAnimated';
import ConceptTriad from './components/ConceptTriad';
import ClassificationGame from './components/ClassificationGame';
import InteractiveDiscovery from './components/InteractiveDiscovery';
import OracleCards from './components/OracleCards';
import AISection from './components/AISection';
import { 
  Zap, 
  ArrowRight, 
  ArrowUp
} from 'lucide-react';

function App() {
  const { y: scrollY } = useScrollPosition();



  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased overflow-x-hidden selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Decorative Glow Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-fuchsia-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Navigation Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrollY > 20 
          ? 'bg-gray-700/85 backdrop-blur-md border-slate-800/80 shadow-lg shadow-black/20 py-2' 
          : 'bg-gray-600/85 border-transparent py-3'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/images/Logo.png" alt="Logo" className="w-[72px] h-[72px] rounded-xl object-contain" />
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#concepts" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Ý Tưởng</a>
            <a href="#game" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Trò Chơi</a>
            <a href="#discovery" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Khám Phá</a>
            <a href="#oracle" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Tình Huống</a>
            <a href="#ai" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">AI</a>
          </nav>

          <div className="flex items-center gap-4">
            <button className="hidden sm:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all shadow-lg shadow-indigo-600/25">
              <span>Bắt đầu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Cinematic Hero Section */}
      <HeroAnimated />

      {/* Concepts Triad Section */}
      <ConceptTriad />

      {/* Interactive Discovery Section */}
      <InteractiveDiscovery />

      {/* Scenarios Oracle Cards Section */}
      <OracleCards />

      {/* Classification Game Section */}
      <ClassificationGame />

      {/* AI Section */}
      <AISection />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12 relative">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
          </div>

          <p className="text-xs text-slate-500">
            &copy; 2026. Thiết kế chuẩn cấu trúc dự án React cho môn học MLN131.
          </p>

          <div className="flex gap-4">
          </div>
        </div>
      </footer>

      {/* Back to top button */}
      {scrollY > 300 && (
        <button 
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-3 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white rounded-xl shadow-lg shadow-indigo-600/30 transition-all duration-300 z-50 hover:y-[-2px]"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

export default App;
