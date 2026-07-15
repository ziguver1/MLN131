import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IMAGES } from '../config/assets';

const conceptsData = [
  {
    id: "tin-nguong",
    title: "Tín Ngưỡng",
    subtitle: "Tín ngưỡng lành mạnh",
    image: IMAGES.concepts.altar,
    color: "from-yellow-500/20 to-yellow-900/40",
    borderColor: "border-yellow-500/50",
    definition: "Hệ thống những niềm tin, sự ngưỡng mộ, cũng như cách thức thể hiện niềm tin của con người trước các sự vật, hiện tượng, lực lượng có tính thần thánh, linh thiêng để cầu mong sự che chở, giúp đỡ.",
    examples: ["Thờ cúng tổ tiên", "Thờ anh hùng dân tộc", "Thờ Mẫu"],
    note: "Là nhu cầu tinh thần chính đáng của con người, được Nhà nước tôn trọng và pháp luật bảo hộ."
  },
  {
    id: "me-tin",
    title: "Mê Tín & Dị Đoan",
    subtitle: "Mê tín cảm tính",
    image: IMAGES.concepts.jossPaper,
    color: "from-orange-500/20 to-orange-900/40",
    borderColor: "border-orange-500/50",
    definition: "Mê tín là niềm tin mê muội, viển vông, không dựa trên một cơ sở khoa học nào. Dị đoan là sự suy đoán, hành động tùy tiện, sai lệch những điều bình thường, chuẩn mực trong cuộc sống.",
    examples: ["Đốt vàng mã tràn lan", "Kiêng ăn trứng trước khi thi vì sợ điểm 0", "Kiêng ra đường thứ 6 ngày 13"],
    note: "Gắn liền với các yếu tố siêu nhiên, thần thánh, hư ảo, phản ánh sai lệch các mối liên hệ nhân quả khách quan."
  },
  {
    id: "me-tin-di-doan",
    title: "Mê Tín Dị Đoan",
    subtitle: "Hành vi cực đoan",
    image: IMAGES.concepts.talisman,
    color: "from-red-500/20 to-red-900/40",
    borderColor: "border-red-500/50",
    definition: "Niềm tin vào các lực lượng siêu nhiên, thần thánh đến mức độ mê muội, cuồng tín, dẫn đến những hành vi cực đoan, sai lệch quá mức, trái với các giá trị văn hóa, đạo đức, pháp luật.",
    examples: ["Bỏ điều trị y khoa để uống nước tro, bùa chú", "Tổ chức thỉnh vong, giải nghiệp tốn hàng trăm triệu đồng", "Xem bói ép buộc ly hôn"],
    note: "Gây tổn hại nghiêm trọng cho cá nhân, xã hội và cộng đồng. Cần được bài trừ và xử lý nghiêm theo pháp luật."
  }
];

export default function ConceptTriad() {
  const [activeTab, setActiveTab] = useState(conceptsData[0]);
  const [isIlluminated, setIsIlluminated] = useState(false);

  return (
    <section id="concepts" className="relative w-full min-h-screen py-20 overflow-hidden bg-[#05070f] flex flex-col justify-center">
      {/* Lớp nền ảnh bức tường */}
      <motion.div 
        className="absolute inset-0 bg-[url('/images/concept-bg.jpg')] bg-cover bg-center pointer-events-none"
        style={{ scale: 1.05 }} 
        animate={{ 
          opacity: 1, 
          filter: isIlluminated ? "contrast(1.1) brightness(1.15) saturate(1.1)" : "contrast(1) brightness(0.85)" 
        }}
        transition={{ duration: 1, ease: "easeOut" }}
      />

      {/* Lớp Overlay làm tối tổng thể */}
      <motion.div 
        className="absolute inset-0 bg-black pointer-events-none z-[5]"
        animate={{ opacity: isIlluminated ? 0 : 0.15 }} 
        transition={{ duration: 1, ease: "easeOut" }}
      />

      {/* Lớp Gradient xóa viền đỉnh của Concept Section */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#05070f] to-transparent z-10 pointer-events-none" />

      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-10 w-[300px] h-[300px] bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[300px] h-[300px] bg-red-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Split-screen Layout Container */}
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 relative z-10 w-full max-w-[95vw] 2xl:max-w-[1600px] mx-auto px-4 lg:px-12 mt-20">
        
        {/* Left Column: Navigation Menu */}
        <div className="w-full lg:w-[350px] xl:w-[400px] shrink-0 flex flex-col justify-center items-start text-left">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900/80 border border-slate-800 rounded-full text-xs font-semibold text-indigo-400 mb-6 backdrop-blur-sm w-fit">
            Phân Biệt Khái Niệm
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-black tracking-wide mb-10 text-white uppercase leading-tight">
            Tín Ngưỡng, <br />
            Mê Tín &amp; Dị Đoan
          </h2>
          
          <div className="flex flex-col gap-6 border-l border-white/5 py-2 w-full">
            {conceptsData.map((concept) => {
              const isActive = activeTab.id === concept.id;
              return (
                <button
                  key={concept.id}
                  onClick={() => setActiveTab(concept)}
                  className={`text-left transition-all duration-300 focus:outline-none w-full ${
                    isActive 
                      ? 'opacity-100 border-l-4 border-yellow-500 pl-6 -ml-[2px]' 
                      : 'opacity-40 hover:opacity-70 border-l-4 border-transparent pl-6'
                  }`}
                >
                  <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">
                    {concept.subtitle}
                  </span>
                  <span className="text-2xl font-serif font-bold text-white block">
                    {concept.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Cinematic Display Frame */}
        <div className="flex-1 w-full relative rounded-[2.5rem] overflow-hidden h-[550px] lg:h-[750px] border border-white/10 shadow-2xl bg-[#0b0f19]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              {/* Background image */}
              <div
                className="absolute inset-0 bg-cover bg-center select-none"
                style={{ backgroundImage: `url(${activeTab.image})` }}
              />
              {/* Lớp Màng Đen Chuyển Sắc (Từ trên xuống) */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/95 via-[#0a0a0a]/70 to-transparent z-10 pointer-events-none" />

              {/* Top concept border accent */}
              <div className={`absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r ${
                activeTab.id === 'tin-nguong' ? 'from-yellow-500 to-transparent' :
                activeTab.id === 'me-tin' ? 'from-orange-500 to-transparent' :
                'from-red-500 to-transparent'
              } z-20`} />

              {/* Khối Nội Dung Căn Đỉnh */}
              <motion.div 
                key={activeTab.id}
                initial={{ opacity: 0, y: -20 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute top-0 left-0 w-full p-8 lg:p-12 xl:p-16 flex flex-col justify-start gap-6 lg:gap-8 z-20 select-text text-left"
              >
                {/* Khối 1: Định nghĩa (Hero Quote Style) */}
                <div>
                  <h4 className="text-[#eed7a1] text-[10px] lg:text-xs font-bold tracking-[0.2em] uppercase mb-3">
                    Định nghĩa học thuật
                  </h4>
                  <p className="text-xl lg:text-3xl font-serif text-white italic leading-relaxed drop-shadow-md">
                    "{activeTab.definition}"
                  </p>
                </div>

                {/* Khối 2: Chia 2 cột (Ví dụ & Đánh giá) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-2">
                  
                  {/* Cột Trái: Biểu hiện thực tiễn */}
                  <div>
                    <h4 className="text-gray-400 text-[10px] lg:text-xs font-bold tracking-[0.2em] uppercase mb-4">
                      Biểu hiện thực tiễn
                    </h4>
                    <ul className="space-y-3">
                      {activeTab.examples.map((ex, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-200 text-sm lg:text-base leading-relaxed">
                          {/* Icon Custom tạo điểm nhấn */}
                          <span className="text-[#eed7a1] mt-0.5 text-lg leading-none">✦</span>
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Cột Phải: Bản chất & Đánh giá */}
                  <div>
                    <h4 className="text-gray-400 text-[10px] lg:text-xs font-bold tracking-[0.2em] uppercase mb-4">
                      Bản chất & Đánh giá
                    </h4>
                    {/* Box Highlight sử dụng màu viền động (activeTab.borderColor) */}
                    <div className={`p-5 rounded-xl bg-[#151515]/80 border-l-4 ${activeTab.borderColor} backdrop-blur-sm shadow-inner`}>
                      <p className="text-sm lg:text-base text-gray-200 leading-relaxed">
                        {activeTab.note}
                      </p>
                    </div>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Lớp sương mù che chân thẻ */}
      <div className="absolute bottom-0 left-0 w-full h-[250px] bg-gradient-to-t from-[#05070f] via-[#05070f]/80 to-transparent z-20 pointer-events-none" />

      {/* Vật thể 2.5D che góc phải dưới - Tích hợp Click */}
      <motion.div 
        className="absolute -bottom-4 -right-4 w-64 h-64 md:w-80 md:h-80 z-30 cursor-pointer mix-blend-screen"
        style={{ 
          backgroundImage: "url('/images/foreground-lamp.jpg')", 
          backgroundSize: 'contain', 
          backgroundPosition: 'bottom right', 
          backgroundRepeat: 'no-repeat' 
        }}
        animate={{ 
          scale: isIlluminated ? 1.05 : 1,
          opacity: isIlluminated ? 1 : 0.6,
          filter: isIlluminated 
            ? 'brightness(1.2) drop-shadow(0 0 25px rgba(255,165,0,0.7))' 
            : 'brightness(0.7) drop-shadow(0 0 0px rgba(0,0,0,0))' 
        }}
        transition={{ duration: 0.5, ease: "easeOut" }} 
        onClick={() => setIsIlluminated(!isIlluminated)}
        whileHover={{ scale: isIlluminated ? 1.05 : 1.02, filter: 'brightness(1.1)' }} 
        title="Nhấn để thắp sáng đền thờ"
      />
    </section>
  );
}
