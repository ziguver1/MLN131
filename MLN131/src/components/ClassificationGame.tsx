import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ExplanationDialog from './ExplanationDialog';
import { CheckCircle2, RefreshCw, HelpCircle } from 'lucide-react';

const casesData = [
  { 
    id: 1, 
    title: "Thờ cúng tổ tiên ngày Tết",
    icon: "🏮",
    text: "Thắp hương, thờ cúng ông bà tổ tiên vào dịp Tết.", 
    type: "Tín ngưỡng", 
    exp: "Đây là một trong những loại hình tín ngưỡng phổ biến nhằm thể hiện niềm tin và sự ngưỡng mộ[cite: 2]. Hành động này phản ánh tâm lý tích cực, thể hiện tình cảm, lòng biết ơn đối với thế hệ đi trước[cite: 2]." 
  },
  { 
    id: 2, 
    title: "Phá nhà đổi vận",
    icon: "🔨",
    text: "Nghe lời thầy bói, đập phá nhà cửa để 'thay phong thủy' đổi vận.", 
    type: "Mê tín", 
    exp: "Đây là niềm tin mê muội, viển vông, không dựa trên một cơ sở khoa học nào[cite: 2]. Việc tin vào mối quan hệ nhân quả không khách quan, bị bao phủ bởi các yếu tố siêu nhiên, hư ảo là biểu hiện rõ nét của sự lệch chuẩn trong nhận thức[cite: 2]." 
  },
  { 
    id: 3, 
    title: "Đi chùa đầu năm",
    icon: "⛩️",
    text: "Đi lễ chùa cầu nguyện bình an cho gia đình đầu năm.", 
    type: "Tín ngưỡng", 
    exp: "Hành vi này thể hiện niềm tin vào lực lượng có tính thần thánh, linh thiêng để cầu mong sự che chở, giúp đỡ[cite: 2]. Nó phản ánh khát vọng hướng thiện và nhu cầu tâm lý muốn được bình yên của con người[cite: 2]." 
  },
  { 
    id: 4, 
    title: "Thỉnh vong, giải nghiệp",
    icon: "💸",
    text: "Tổ chức lễ 'thỉnh vong', 'giải nghiệp' tốn hàng trăm triệu đồng.", 
    type: "Mê tín dị đoan", 
    exp: "Niềm tin này đã đạt đến mức độ mê muội, cuồng tín, dẫn đến những hành vi cực đoan[cite: 2]. Việc trục lợi dựa trên sự thần bí không chỉ trái với các giá trị văn hóa, đạo đức mà còn gây tổn hại lớn về kinh tế cho cá nhân và xã hội[cite: 2]." 
  },
  { 
    id: 5, 
    title: "Thờ anh hùng dân tộc",
    icon: "🇻🇳",
    text: "Thờ phụng các anh hùng dân tộc (như Đền Hùng, đền Trần).", 
    type: "Tín ngưỡng", 
    exp: "Đây là loại hình tín ngưỡng thờ anh hùng dân tộc[cite: 2]. Dưới góc độ tâm lý, điều này gắn liền với tình cảm tích cực, lòng kính trọng sâu sắc đối với những người có công với nước, với dân[cite: 2]." 
  },
  { 
    id: 6, 
    title: "Kiêng kỵ 'Thứ 6 ngày 13'",
    icon: "🗓️",
    text: "Tin rằng 'Thứ 6 ngày 13' thì không được ra đường vì sẽ gặp tai nạn.", 
    type: "Mê tín", 
    exp: "Hành vi này thuộc phạm trù dị đoan - sự suy đoán một cách tùy tiện, sai lệch những điều bình thường[cite: 2]. Đây là niềm tin không có cơ sở khoa học về mối liên hệ nhân quả khách quan, tất yếu[cite: 2]." 
  },
  { 
    id: 7, 
    title: "Nghi lễ hầu đồng",
    icon: "🪕",
    text: "Thực hành nghi lễ hầu đồng", 
    type: "Tín ngưỡng", 
    exp: "Được xếp vào loại hình tín ngưỡng thờ Mẫu[cite: 2]. Đây là hệ thống những niềm tin, sự ngưỡng mộ được công nhận và tôn trọng, giúp thỏa mãn nhu cầu tinh thần của quần chúng nhân dân[cite: 2]." 
  },
  { 
    id: 8, 
    title: "Uống 'nước thánh' trừ tà",
    icon: "🧪",
    text: "Bỏ điều trị y khoa để uống 'nước thánh' trừ tà ma trong người.", 
    type: "Mê tín dị đoan", 
    exp: "Niềm tin mù quáng vào thế lực siêu nhiên đã dẫn đến hành vi cực đoan, sai lệch quá mức[cite: 2]. Hành động từ chối y khoa này trái với pháp luật và gây tổn hại trực tiếp đến tính mạng của cá nhân[cite: 2]." 
  },
  { 
    id: 9, 
    title: "Lạm dụng vàng mã",
    icon: "🔥",
    text: "Đốt vàng mã quá mức, tràn lan vì tin rằng 'trần sao âm vậy'.", 
    type: "Mê tín", 
    exp: "Sự suy đoán và hành động một cách tùy tiện, lệch chuẩn[cite: 2]. Niềm tin này phản ánh hiện thực một cách hư ảo, không có mối liên hệ khách quan, gây lãng phí và ảnh hưởng tiêu cực đến cộng đồng[cite: 2]." 
  },
  { 
    id: 10, 
    title: "Đọc kinh rèn tâm tính",
    icon: "📖",
    text: "Đọc kinh phật, kinh thánh để rèn tâm tính.", 
    type: "Tín ngưỡng", 
    exp: "Nhiều tôn giáo có tính nhân văn, nhân đạo và hướng thiện[cite: 2]. Việc thực hành này phản ánh khát vọng của người lao động về một xã hội tự do, bình đẳng, bác ái, giúp thỏa mãn nhu cầu tinh thần chính đáng[cite: 2]." 
  }
];

export default function ClassificationGame() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showExplanation, setShowExplanation] = useState(false);
  const [shakingPedestal, setShakingPedestal] = useState<string | null>(null);
  const [flashingPedestal, setFlashingPedestal] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  // References to the drop zone elements for collision detection
  const tinNguongRef = useRef<HTMLDivElement>(null);
  const meTinRef = useRef<HTMLDivElement>(null);
  const meTinDiDoanRef = useRef<HTMLDivElement>(null);

  const currentCase = casesData[currentIndex];

  const checkCollision = (pointX: number, pointY: number) => {
    const rects = [
      { type: 'Tín ngưỡng', rect: tinNguongRef.current?.getBoundingClientRect() },
      { type: 'Mê tín', rect: meTinRef.current?.getBoundingClientRect() },
      { type: 'Mê tín dị đoan', rect: meTinDiDoanRef.current?.getBoundingClientRect() }
    ];

    for (const r of rects) {
      if (r.rect) {
        const { left, right, top, bottom } = r.rect;
        if (pointX >= left && pointX <= right && pointY >= top && pointY <= bottom) {
          return r.type;
        }
      }
    }
    return null;
  };

  const handleSelection = (selectedType: string) => {
    if (showExplanation || status === 'correct') return;

    if (selectedType === currentCase.type) {
      setStatus('correct');
      setFlashingPedestal(selectedType);
      setScore((prev) => prev + 1);
      setTimeout(() => {
        setShowExplanation(true);
        setFlashingPedestal(null);
      }, 500);
    } else {
      setStatus('wrong');
      setShakingPedestal(selectedType);
      // Reset card status and shake animations after a brief period
      setTimeout(() => {
        setStatus('idle');
        setShakingPedestal(null);
      }, 600);
    }
  };

  const handleDragEnd = (_event: any, info: any) => {
    // absolute cursor coordinate
    const targetType = checkCollision(info.point.x, info.point.y);
    if (targetType) {
      handleSelection(targetType);
    }
  };

  const handleNext = () => {
    setShowExplanation(false);
    setStatus('idle');
    if (currentIndex + 1 < casesData.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsGameOver(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setStatus('idle');
    setShowExplanation(false);
    setIsGameOver(false);
  };

  return (
    <section id="game" className="relative w-full min-h-screen py-24 px-6 bg-[#0b0f19] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />
      
      <div className="max-w-4xl w-full flex flex-col items-center z-10 select-none">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-400">
            Tương tác đa chiều
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-serif text-white tracking-wider mt-3">
            PHÂN LOẠI NHÂN SINH QUAN
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl text-sm md:text-base">
            Kéo thả thẻ bài hoặc nhấp chọn trực tiếp vào bệ đá tương ứng để kiểm tra sự khác biệt giữa Tín ngưỡng, Mê tín và Mê tín dị đoan.
          </p>
        </div>

        {!isGameOver ? (
          <>
            {/* Progress indicator */}
            <div className="w-full max-w-lg flex flex-col gap-2 mb-8">
              <div className="flex justify-between text-xs text-slate-400 font-mono">
                <span>TIẾN TRÌNH: {currentIndex + 1}/{casesData.length}</span>
                <span>ĐIỂM: {score}</span>
              </div>
              <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-indigo-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentIndex + 1) / casesData.length) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>

            {/* Draggable Area Container */}
            <div className="relative w-full max-w-lg h-72 flex items-center justify-center mb-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  drag
                  dragSnapToOrigin={true}
                  onDragEnd={handleDragEnd}
                  whileDrag={{ scale: 1.05, cursor: 'grabbing', zIndex: 50 }}
                  initial={{ opacity: 0, scale: 0.8, y: 50 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1, 
                    y: 0,
                    borderColor: status === 'correct' ? '#10b981' : status === 'wrong' ? '#ef4444' : 'rgba(255,255,255,0.1)'
                  }}
                  exit={{ opacity: 0, scale: 0.8, y: -50 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 25 }}
                  className="absolute w-full h-full p-8 rounded-2xl bg-slate-900/90 border border-white/10 backdrop-blur-md shadow-2xl flex flex-col justify-between cursor-grab pointer-events-auto select-none"
                >
                  {/* Card Corner Accents */}
                  <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-white/20" />
                  <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-white/20" />
                  <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-white/20" />
                  <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-white/20" />

                  {/* Card Header Icon */}
                  <div className="flex justify-center text-slate-500">
                    <HelpCircle className="w-8 h-8 animate-pulse text-indigo-400/50" />
                  </div>

                  {/* Card Text Content */}
                  <div className="text-center px-2 py-4">
                    <p className="text-slate-100 text-base md:text-lg leading-relaxed font-medium">
                      "{currentCase.text}"
                    </p>
                  </div>

                  {/* Drag Tips indicator */}
                  <div className="text-center text-[10px] text-slate-500 uppercase tracking-widest font-mono">
                    Kéo thẻ này thả vào các bệ bên dưới
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Drop Zones (Bệ Đá Tương Tác) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl justify-center items-stretch mt-6">
              
              {/* Bệ 1: Tín Ngưỡng */}
              <motion.div
                ref={tinNguongRef}
                onClick={() => handleSelection('Tín ngưỡng')}
                animate={
                  shakingPedestal === 'Tín ngưỡng' 
                    ? { x: [-8, 8, -8, 8, 0] } 
                    : flashingPedestal === 'Tín ngưỡng' 
                    ? { scale: [1, 1.08, 1] } 
                    : {}
                }
                transition={{ duration: 0.4 }}
                className={`flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-900/60 border-2 cursor-pointer transition-all duration-300 hover:bg-slate-900/80 hover:border-amber-500/80 active:scale-95 group ${
                  flashingPedestal === 'Tín ngưỡng' 
                    ? 'border-emerald-500 bg-emerald-950/20 shadow-[0_0_20px_rgba(16,185,129,0.3)]' 
                    : shakingPedestal === 'Tín ngưỡng' 
                    ? 'border-red-500 bg-red-950/20 shadow-[0_0_20px_rgba(239,68,68,0.3)]' 
                    : 'border-white/5 shadow-[0_0_15px_rgba(251,191,36,0.05)]'
                }`}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-amber-500/10 text-amber-400 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(251,191,36,0.15)]">
                  🔱
                </div>
                <h3 className="text-lg font-semibold tracking-widest uppercase text-amber-400 group-hover:text-amber-300">
                  Tín Ngưỡng
                </h3>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono mt-2 group-hover:text-slate-400">
                  Thờ cúng, biết ơn
                </span>
              </motion.div>

              {/* Bệ 2: Mê Tín */}
              <motion.div
                ref={meTinRef}
                onClick={() => handleSelection('Mê tín')}
                animate={
                  shakingPedestal === 'Mê tín' 
                    ? { x: [-8, 8, -8, 8, 0] } 
                    : flashingPedestal === 'Mê tín' 
                    ? { scale: [1, 1.08, 1] } 
                    : {}
                }
                transition={{ duration: 0.4 }}
                className={`flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-900/60 border-2 cursor-pointer transition-all duration-300 hover:bg-slate-900/80 hover:border-orange-500/80 active:scale-95 group ${
                  flashingPedestal === 'Mê tín' 
                    ? 'border-emerald-500 bg-emerald-950/20 shadow-[0_0_20px_rgba(16,185,129,0.3)]' 
                    : shakingPedestal === 'Mê tín' 
                    ? 'border-red-500 bg-red-950/20 shadow-[0_0_20px_rgba(239,68,68,0.3)]' 
                    : 'border-white/5 shadow-[0_0_15px_rgba(249,115,22,0.05)]'
                }`}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-orange-500/10 text-orange-400 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(249,115,22,0.15)]">
                  🔮
                </div>
                <h3 className="text-lg font-semibold tracking-widest uppercase text-orange-400 group-hover:text-orange-300">
                  Mê Tín
                </h3>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono mt-2 group-hover:text-slate-400">
                  May rủi, hư ảo
                </span>
              </motion.div>

              {/* Bệ 3: Mê Tín Dị Đoan */}
              <motion.div
                ref={meTinDiDoanRef}
                onClick={() => handleSelection('Mê tín dị đoan')}
                animate={
                  shakingPedestal === 'Mê tín dị đoan' 
                    ? { x: [-8, 8, -8, 8, 0] } 
                    : flashingPedestal === 'Mê tín dị đoan' 
                    ? { scale: [1, 1.08, 1] } 
                    : {}
                }
                transition={{ duration: 0.4 }}
                className={`flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-900/60 border-2 cursor-pointer transition-all duration-300 hover:bg-slate-900/80 hover:border-red-500/80 active:scale-95 group ${
                  flashingPedestal === 'Mê tín dị đoan' 
                    ? 'border-emerald-500 bg-emerald-950/20 shadow-[0_0_20px_rgba(16,185,129,0.3)]' 
                    : shakingPedestal === 'Mê tín dị đoan' 
                    ? 'border-red-500 bg-red-950/20 shadow-[0_0_20px_rgba(239,68,68,0.3)]' 
                    : 'border-white/5 shadow-[0_0_15px_rgba(239,68,68,0.05)]'
                }`}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-red-500/10 text-red-400 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(239,68,68,0.15)]">
                  ☠️
                </div>
                <h3 className="text-lg font-semibold tracking-widest uppercase text-red-400 group-hover:text-red-300">
                  Mê Tín Dị Đoan
                </h3>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono mt-2 group-hover:text-slate-400">
                  Cực đoan, nguy hại
                </span>
              </motion.div>

            </div>

            {/* Tap explanation alert tip */}
            <p className="text-slate-600 text-xs mt-8 font-mono text-center uppercase tracking-[0.1em]">
              * Mẹo: Bạn có thể nhấp chuột trực tiếp lên các bệ đá để trả lời nhanh.
            </p>
          </>
        ) : (
          /* Game Over Screen */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg p-8 rounded-2xl bg-slate-900/90 border border-white/10 backdrop-blur-md shadow-2xl flex flex-col items-center text-center"
          >
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mb-6" />
            <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wider mb-2">
              Hoàn Thành Thử Thách!
            </h3>
            <p className="text-slate-400 text-sm mb-6">
              Bạn đã hoàn thành việc phân loại cả 10 tình huống thực hành.
            </p>
            <div className="w-full p-4 rounded-xl bg-slate-950/60 border border-white/5 mb-8 flex justify-around">
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-mono block">Số câu đúng</span>
                <span className="text-2xl font-bold text-emerald-400">{score}/10</span>
              </div>
              <div className="w-px bg-slate-800" />
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-mono block">Tỷ lệ chính xác</span>
                <span className="text-2xl font-bold text-indigo-400">{(score / 10) * 100}%</span>
              </div>
            </div>
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-semibold rounded-xl transition-all shadow-lg shadow-indigo-600/25"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Chơi lại</span>
            </button>
          </motion.div>
        )}

      </div>

      {/* Explanation Dialog Modal (Popup) */}
      <ExplanationDialog
        isOpen={showExplanation}
        onClose={handleNext}
        currentCase={currentCase as any}
      />

    </section>
  );
}
