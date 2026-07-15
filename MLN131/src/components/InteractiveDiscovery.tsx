import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, HelpCircle, Activity, Globe, Scale, Award } from 'lucide-react';
import contentData from '../data/content.json';
import KnowledgeMap from './KnowledgeMap';
import type { HotspotNodeData } from './KnowledgeMap';
import DetailPanel from './DetailPanel';

export default function InteractiveDiscovery() {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [completedNodes, setCompletedNodes] = useState<string[]>([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizState, setQuizState] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const items: HotspotNodeData[] = [
    {
      id: 'ban-chat',
      title: contentData.marxistViews[0].title,
      badge: contentData.marxistViews[0].badge,
      subtitle: "Thế giới quan khoa học về bản chất của tôn giáo",
      teaser: "Hình thái ý thức xã hội",
      content: contentData.marxistViews[0].description,
      quote: contentData.marxistViews[0].quote,
      author: contentData.marxistViews[0].author,
      icon: <BookOpen className="w-5 h-5" />,
      x: "20%",
      y: "25%",
      delay: 0,
      readingTime: "3 phút đọc",
      definition: "Tôn giáo là một hình thái ý thức xã hội phản ánh hư ảo, hoang đường hiện thực khách quan vào đầu óc con người.",
      explanation: "Bản chất tôn giáo là sự bất lực trước các lực lượng tự nhiên và xã hội, được nhân cách hóa thành các lực lượng siêu nhiên thần thánh che chở.",
      keyPoints: [
        "Ý thức tôn giáo phản ánh thụ động trước đời sống.",
        "Mượn biểu tượng siêu nhiên để xoa dịu nỗi đau thực tại.",
        "Chứa đựng các giá trị nhân văn, đạo đức phù hợp văn hóa xã hội."
      ],
      examples: [
        "Người dân cầu khấn mưa thuận hòa trước các hiện tượng thiên tai bí ẩn.",
        "Tìm kiếm sự bình yên và động lực vượt lên nghịch cảnh thông qua niềm tin tâm linh."
      ],
      diagram: (
        <svg className="w-full h-32 bg-black/45 rounded-xl border border-white/5 p-2" viewBox="0 0 400 120">
          <rect x="20" y="35" width="110" height="50" rx="10" fill="none" stroke="#eed7a1" strokeWidth="1.5" />
          <text x="75" y="64" fill="#eed7a1" fontSize="10" textAnchor="middle" fontWeight="bold">Hiện thực khách quan</text>
          
          <path d="M 140 60 L 260 60" stroke="#eed7a1" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
          <polygon points="260,57 266,60 260,63" fill="#eed7a1" />
          <text x="200" y="50" fill="#gray-400" fontSize="9" textAnchor="middle">Phản ánh hư ảo</text>
          
          <rect x="270" y="35" width="110" height="50" rx="10" fill="none" stroke="#eed7a1" strokeWidth="1.5" />
          <text x="325" y="64" fill="#fff" fontSize="10" textAnchor="middle">Ý thức con người</text>
        </svg>
      ),
      rememberThis: "K.Marx nhấn mạnh: Tôn giáo là tiếng thở dài của chúng sinh bị áp bức, là trái tim của thế giới không có trái tim. Tôn giáo là thuốc phiện của nhân dân.",
      references: "Giáo trình Chủ nghĩa xã hội khoa học - Bộ Giáo dục và Đào tạo.",
      quiz: [
        {
          question: "Theo lý thuyết Mác - Lênin, tôn giáo phản ánh hiện thực như thế nào?",
          options: ["Phản ánh khoa học, biện chứng", "Phản ánh hư ảo, hoang đường", "Phản ánh chính xác 100% thực tế", "Không phản ánh gì cả"],
          correctIndex: 1
        },
        {
          question: "Điền vào chỗ trống: Tôn giáo là ______ của nhân dân.",
          options: ["Ánh sáng tri thức", "Thuốc phiện", "Nguồn gốc đạo đức", "Định mệnh"],
          correctIndex: 1
        },
        {
          question: "Bản chất của tôn giáo có tính chất gì?",
          options: ["Tính vĩnh hằng bất biến", "Tính lịch sử, có bắt đầu và kết thúc", "Tính phi lý vô nghĩa", "Tính giai cấp không thay đổi"],
          correctIndex: 1
        }
      ]
    },
    {
      id: 'nguon-goc',
      title: contentData.marxistViews[1].title,
      badge: contentData.marxistViews[1].badge,
      subtitle: "Ba nguồn gốc căn bản tạo nên tôn giáo",
      teaser: "Nhận thức, Kinh tế, Tâm lý",
      content: contentData.marxistViews[1].description,
      quote: contentData.marxistViews[1].quote,
      author: contentData.marxistViews[1].author,
      icon: <HelpCircle className="w-5 h-5" />,
      x: "80%",
      y: "25%",
      delay: 0.4,
      readingTime: "4 phút đọc",
      definition: "Tôn giáo được hình thành và tồn tại dựa trên ba nguồn gốc chính: Kinh tế - xã hội, Nhận thức và Tâm lý.",
      explanation: "Sự bất lực của con người trước thiên nhiên, sự áp bức giai cấp cộng với tâm lý lo sợ tạo chỗ dựa vững chắc cho ý niệm tâm linh.",
      keyPoints: [
        "Kinh tế - xã hội: Lực lượng sản xuất kém phát triển và bất công giai cấp.",
        "Nhận thức: Sự tuyệt đối hóa các khái niệm trừu tượng vượt quá hiện thực khách quan.",
        "Tâm lý: Sự sợ hãi thiên tai, cái chết, bệnh tật và nhu cầu tìm kiếm bình yên tinh thần."
      ],
      examples: [
        "Người nguyên thủy thờ thần sấm sét vì không lý giải được hiện tượng phóng điện trong không khí.",
        "Nạn nhân của bất công xã hội tìm kiếm sự công bằng ở kiếp sau thông qua quy luật nhân quả."
      ],
      diagram: (
        <svg className="w-full h-32 bg-black/45 rounded-xl border border-white/5 p-2" viewBox="0 0 400 120">
          <rect x="15" y="35" width="105" height="50" rx="8" fill="none" stroke="#eed7a1" strokeWidth="1.5" />
          <text x="67" y="64" fill="#fff" fontSize="9" textAnchor="middle">Kinh tế - Xã hội</text>
          
          <rect x="147" y="35" width="105" height="50" rx="8" fill="none" stroke="#eed7a1" strokeWidth="1.5" />
          <text x="200" y="64" fill="#fff" fontSize="9" textAnchor="middle">Nhận thức</text>
          
          <rect x="280" y="35" width="105" height="50" rx="8" fill="none" stroke="#eed7a1" strokeWidth="1.5" />
          <text x="332" y="64" fill="#fff" fontSize="9" textAnchor="middle">Tâm lý</text>
        </svg>
      ),
      rememberThis: "Chừng nào con người chưa hoàn toàn làm chủ tự nhiên và xã hội, chừng đó nguồn gốc sản sinh tôn giáo vẫn còn tồn tại.",
      references: "Tác phẩm 'Chống Dühring' - F.Engels.",
      quiz: [
        {
          question: "Nguồn gốc kinh tế - xã hội cốt lõi sản sinh tôn giáo là gì?",
          options: ["Sự giàu có tột bậc", "Sự bất lực trước lực lượng sản xuất kém phát triển và bất công giai cấp", "Chiến tranh vũ trụ", "Sự xuất hiện của tiền tệ"],
          correctIndex: 1
        },
        {
          question: "Nguồn gốc nhận thức của tôn giáo xuất hiện khi nào?",
          options: ["Con người làm chủ hoàn toàn khoa học", "Sự tuyệt đối hóa các khái niệm trừu tượng vượt quá thực tiễn", "Khi con người ngừng tư duy", "Khi ngôn ngữ viết ra đời"],
          correctIndex: 1
        },
        {
          question: "Tâm lý sợ hãi trước cái chết, dịch bệnh thuộc về nguồn gốc nào?",
          options: ["Nguồn gốc nhận thức", "Nguồn gốc tâm lý", "Nguồn gốc lịch sử", "Nguồn gốc chính trị"],
          correctIndex: 1
        }
      ]
    },
    {
      id: 'tinh-chat',
      title: contentData.marxistViews[2].title,
      badge: contentData.marxistViews[2].badge,
      subtitle: "Tính chất lịch sử, quần chúng và chính trị",
      teaser: "Lịch sử, Quần chúng, Chính trị",
      content: contentData.marxistViews[2].description,
      quote: contentData.marxistViews[2].quote,
      author: contentData.marxistViews[2].author,
      icon: <Activity className="w-5 h-5" />,
      x: "15%",
      y: "75%",
      delay: 0.8,
      readingTime: "4 phút đọc",
      definition: "Tôn giáo có ba tính chất đặc trưng cơ bản: Tính lịch sử, Tính quần chúng và Tính chính trị.",
      explanation: "Tôn giáo không tồn tại vĩnh hằng mà sinh diệt theo lịch sử, đáp ứng tinh thần số đông và chịu ảnh hưởng sâu sắc của đấu tranh chính trị.",
      keyPoints: [
        "Tính lịch sử: Biến đổi giáo lý, tổ chức và sẽ tiêu vong khi không còn cơ sở tồn tại.",
        "Tính quần chúng: Là nơi sinh hoạt văn hóa tinh thần của hàng tỷ người trên thế giới.",
        "Tính chính trị: Xuất hiện khi xã hội phân chia giai cấp, được giai cấp thống trị lợi dụng cai trị."
      ],
      examples: [
        "Sự chuyển dịch của Phật giáo từ Ấn Độ sang các quốc gia Đông Á mang bản sắc bản địa khác nhau.",
        "Các cuộc chiến tranh thập tự chinh thời Trung Cổ lợi dụng vỏ bọc tôn giáo để mở rộng lãnh thổ."
      ],
      diagram: (
        <svg className="w-full h-32 bg-black/45 rounded-xl border border-white/5 p-2" viewBox="0 0 400 120">
          <circle cx="80" cy="60" r="30" fill="none" stroke="#eed7a1" strokeWidth="1.5" />
          <text x="80" y="64" fill="#fff" fontSize="9" textAnchor="middle">Lịch sử</text>
          
          <circle cx="200" cy="60" r="30" fill="none" stroke="#eed7a1" strokeWidth="1.5" />
          <text x="200" y="64" fill="#fff" fontSize="9" textAnchor="middle">Quần chúng</text>
          
          <circle cx="320" cy="60" r="30" fill="none" stroke="#eed7a1" strokeWidth="1.5" />
          <text x="320" y="64" fill="#fff" fontSize="9" textAnchor="middle">Chính trị</text>
        </svg>
      ),
      rememberThis: "Cần phân biệt rõ đức tin thuần túy của quần chúng với sự lợi dụng tôn giáo phục vụ mục đích giai cấp áp bức.",
      references: "Giáo trình lý luận chính trị cao cấp.",
      quiz: [
        {
          question: "Tôn giáo sẽ tiêu vong khi nào?",
          options: ["Khi khoa học cấm đoán", "Khi điều kiện kinh tế - xã hội sinh ra nó bị triệt tiêu", "Khi không còn đền thờ", "Tôn giáo không bao giờ biến mất"],
          correctIndex: 1
        },
        {
          question: "Tính chất nào phản ánh tôn giáo là nơi sinh hoạt văn hóa tinh thần của đông đảo nhân dân?",
          options: ["Tính lịch sử", "Tính quần chúng", "Tính chính trị", "Tính giai cấp"],
          correctIndex: 1
        },
        {
          question: "Tính chính trị của tôn giáo hình thành rõ nét nhất từ khi nào?",
          options: ["Khi loài người xuất hiện", "Khi xã hội phân chia giai cấp và xuất hiện nhà nước", "Khi thế giới hội nhập toàn cầu", "Khi internet ra đời"],
          correctIndex: 1
        }
      ]
    },
    {
      id: 'thuc-tien',
      title: contentData.storytellerSplit[0].title,
      badge: "Thực Tiễn\nViệt Nam",
      subtitle: contentData.storytellerSplit[0].subtitle,
      teaser: "Đa tôn giáo, đan xen hòa bình",
      content: contentData.storytellerSplit[0].paragraphs.join("\n\n"),
      icon: <Globe className="w-5 h-5" />,
      x: "85%",
      y: "75%",
      delay: 1.2,
      readingTime: "4 phút đọc",
      definition: "Việt Nam là quốc gia đa dân tộc, đa tôn giáo với sự đan xen hài hòa, không xảy ra xung đột tôn giáo gay gắt.",
      explanation: "Đồng bào các tôn giáo luôn đồng hành cùng dân tộc trong công cuộc xây dựng, bảo vệ Tổ quốc và bảo tồn văn hóa.",
      keyPoints: [
        "Tính đa dạng: Có nhiều tôn giáo nội sinh (Hòa Hảo, Cao Đài) và ngoại nhập (Phật giáo, Công giáo).",
        "Tính hòa hợp: Các tôn giáo đan xen nhau, chịu ảnh hưởng sâu sắc từ tín ngưỡng bản địa thờ cúng tổ tiên.",
        "Số lượng tín đồ lớn, chiếm khoảng 27% dân số cả nước."
      ],
      examples: [
        "Chùa Một Cột, Nhà thờ Đức Bà là các biểu tượng tôn giáo nổi tiếng hòa hợp vào kiến trúc đô thị Việt Nam.",
        "Lễ Vu Lan của Phật giáo được đông đảo người dân không theo đạo cùng tham gia báo hiếu cha mẹ."
      ],
      diagram: (
        <svg className="w-full h-32 bg-black/45 rounded-xl border border-white/5 p-2" viewBox="0 0 400 120">
          <circle cx="200" cy="60" r="45" fill="none" stroke="#eed7a1" strokeWidth="1" strokeDasharray="3 3" />
          <text x="200" y="64" fill="#eed7a1" fontSize="12" textAnchor="middle" fontWeight="bold">Hòa hợp dân tộc</text>
          
          <circle cx="110" cy="60" r="22" fill="none" stroke="#fff" strokeWidth="1" />
          <text x="110" y="63" fill="#fff" fontSize="8" textAnchor="middle">Nội sinh</text>
          
          <circle cx="290" cy="60" r="22" fill="none" stroke="#fff" strokeWidth="1" />
          <text x="290" y="63" fill="#fff" fontSize="8" textAnchor="middle">Du nhập</text>
        </svg>
      ),
      rememberThis: "Đoàn kết giữa các tôn giáo và đoàn kết giữa người có đạo với không có đạo là nhân tố củng cố khối đại đoàn kết dân tộc.",
      references: "Ban Tôn giáo Chính phủ Việt Nam.",
      quiz: [
        {
          question: "Việt Nam có đặc điểm tôn giáo nổi bật nào?",
          options: ["Độc tôn Phật giáo", "Đa tôn giáo, đan xen hòa bình và không xung đột gay gắt", "Cấm đoán mọi tôn giáo từ bên ngoài", "Không có hoạt động tín ngưỡng bản địa"],
          correctIndex: 1
        },
        {
          question: "Tôn giáo nào sau đây là tôn giáo nội sinh xuất hiện tại Việt Nam?",
          options: ["Phật giáo", "Cao Đài và Hòa Hảo", "Công giáo", "Hồi giáo"],
          correctIndex: 1
        },
        {
          question: "Nền tảng giúp các tôn giáo chung sống hòa hợp ở Việt Nam là gì?",
          options: ["Truyền thống khoan dung văn hóa và tinh thần đại đoàn kết dân tộc", "Bất đồng sắc tộc sâu sắc", "Sự kiểm duyệt khắt khe", "Sự biệt lập địa lý"],
          correctIndex: 0
        }
      ]
    },
    {
      id: 'chinh-sach',
      title: contentData.storytellerSplit[1].title,
      badge: "Chính Sách",
      subtitle: contentData.storytellerSplit[1].subtitle,
      teaser: "Tự do, bình đẳng, tôn trọng",
      content: contentData.storytellerSplit[1].paragraphs.join("\n\n"),
      icon: <Scale className="w-5 h-5" />,
      x: "50%",
      y: "90%",
      delay: 1.6,
      readingTime: "4 phút đọc",
      definition: "Chính sách nhất quán của Việt Nam là tôn trọng và bảo hộ quyền tự do tín ngưỡng, tôn giáo của mọi công dân.",
      explanation: "Đảng và Nhà nước bảo đảm hoạt động tôn giáo đúng pháp luật, đồng thời nghiêm cấm lợi dụng tôn giáo để chia rẽ khối đoàn kết.",
      keyPoints: [
        "Bảo đảm quyền tự do tín ngưỡng, tôn giáo và quyền không theo tôn giáo nào.",
        "Các tôn giáo bình đẳng trước pháp luật, tự quản lý các công việc nội bộ.",
        "Phát huy giá trị đạo đức tốt đẹp và nguồn lực tôn giáo trong phát triển đất nước."
      ],
      examples: [
        "Luật Tín ngưỡng, tôn giáo chính thức có hiệu lực từ năm 2018 tạo hành lang pháp lý thông thoáng.",
        "Nhà nước hỗ trợ tổ chức các ngày lễ trọng đại như Đại lễ Phật đản Vesak quốc tế."
      ],
      diagram: (
        <svg className="w-full h-32 bg-black/45 rounded-xl border border-white/5 p-2" viewBox="0 0 400 120">
          <rect x="30" y="35" width="340" height="50" rx="10" fill="none" stroke="#eed7a1" strokeWidth="1.5" />
          <text x="200" y="55" fill="#eed7a1" fontSize="11" textAnchor="middle" fontWeight="bold">Tự do Tín ngưỡng &amp; Bình đẳng pháp luật</text>
          <text x="200" y="72" fill="#fff" fontSize="9" textAnchor="middle">Nghiêm cấm lợi dụng tôn giáo để chống phá khối đại đoàn kết</text>
        </svg>
      ),
      rememberThis: "Tôn trọng tự do tôn giáo luôn đi đôi với việc giữ vững kỷ cương pháp luật và sự ổn định chính trị xã hội.",
      references: "Hiến pháp nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.",
      quiz: [
        {
          question: "Chính sách nhất quán của Việt Nam về quyền tự do tín ngưỡng là gì?",
          options: ["Chỉ bảo hộ người theo đạo Phật", "Tôn trọng và bảo đảm quyền tự do tín ngưỡng, tôn giáo và tự do không tín ngưỡng", "Yêu cầu tất cả mọi người phải tham gia một tôn giáo", "Cấm các tôn giáo nước ngoài hoạt động"],
          correctIndex: 1
        },
        {
          question: "Hành vi lợi dụng tôn giáo để trục lợi hoặc chống phá khối đại đoàn kết dân tộc sẽ bị:",
          options: ["Khuyến khích công khai", "Xử lý nghiêm minh theo quy định của pháp luật", "Bỏ qua không can thiệp", "Phạt hành chính nhẹ"],
          correctIndex: 1
        },
        {
          question: "Đạo luật chuyên ngành điều chỉnh trực tiếp hoạt động tôn giáo tại Việt Nam ban hành năm 2016 là:",
          options: ["Luật Dân sự", "Luật Tín ngưỡng, tôn giáo", "Luật Đất đai", "Luật Hình sự"],
          correctIndex: 1
        }
      ]
    }
  ];

  const activeNode = items.find(i => i.id === activeNodeId) || null;

  const handleNodeClick = (nodeId: string) => {
    setActiveNodeId(nodeId);
    setCurrentQuizIndex(0);
    setSelectedOption(null);
    setQuizState('idle');
  };

  const handleOptionSelect = (optionIndex: number) => {
    if (!activeNode || quizState !== 'idle') return;
    
    setSelectedOption(optionIndex);
    const correctIndex = activeNode.quiz[currentQuizIndex].correctIndex;
    
    if (optionIndex === correctIndex) {
      setQuizState('correct');
      setTimeout(() => {
        if (currentQuizIndex < 2) {
          setCurrentQuizIndex(prev => prev + 1);
          setSelectedOption(null);
          setQuizState('idle');
        } else {
          if (!completedNodes.includes(activeNode.id)) {
            setCompletedNodes(prev => [...prev, activeNode.id]);
          }
          setQuizState('idle');
        }
      }, 1000);
    } else {
      setQuizState('wrong');
      setTimeout(() => {
        setSelectedOption(null);
        setQuizState('idle');
      }, 1200);
    }
  };

  const handlePrev = () => {
    if (!activeNode) return;
    const currentIndex = items.findIndex(i => i.id === activeNode.id);
    const prevIndex = (currentIndex - 1 + items.length) % items.length;
    handleNodeClick(items[prevIndex].id);
  };

  const handleNext = () => {
    if (!activeNode) return;
    const currentIndex = items.findIndex(i => i.id === activeNode.id);
    const nextIndex = (currentIndex + 1) % items.length;
    handleNodeClick(items[nextIndex].id);
  };

  const handleClosePanel = () => {
    setActiveNodeId(null);
  };

  const isAllCompleted = completedNodes.length === 5;

  return (
    <section 
      id="discovery" 
      className="relative w-full min-h-screen bg-[#05070f] flex flex-col items-center justify-start overflow-hidden border-t border-slate-900/40 select-text py-20"
    >
      {/* Background Image Container */}
      <div 
        className="absolute inset-0 bg-cover bg-center pointer-events-none transition-all duration-[800ms]"
        style={{ 
          backgroundImage: "url('/images/discovery-bg.jpg')",
          transform: activeNodeId ? "scale(1.03)" : "scale(1)"
        }}
      />
      {/* Dark vignette overlay */}
      <motion.div 
        className="absolute inset-0 bg-black pointer-events-none z-[1]"
        animate={{ opacity: activeNodeId ? 0.75 : 0.45 }}
        transition={{ duration: 0.8 }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(5,7,15,0.95)_100%)] pointer-events-none z-[1]" />

      {/* Responsive layout container (flex-row for desktop, flex-col for mobile) */}
      <div className={`layout flex flex-col lg:flex-row w-full relative z-10 transition-all duration-[350ms] ease-in-out ${activeNodeId ? 'popup-open' : ''}`}>
        
        {/* Left Panel: Spotlight Header + Knowledge Map */}
        <div className={`left-panel flex-1 flex flex-col items-center justify-center py-10 transition-all duration-[350ms] ease-in-out ${
          activeNodeId ? 'scale-95 lg:scale-90 -translate-y-4 lg:translate-y-0 lg:-translate-x-6' : 'scale-100 translate-x-0'
        }`}>
          {/* Spotlight Header Text */}
          <div className="relative text-center max-w-2xl z-20 px-6 mb-8 select-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900/80 border border-slate-800 rounded-full text-xs font-semibold text-[#eed7a1] mb-4 backdrop-blur-md tracking-widest uppercase">
              ✦ Bản đồ tri thức
            </span>
            <h2 className="text-2xl md:text-4xl font-serif text-white uppercase font-black tracking-wide leading-tight mb-3 max-w-lg mx-auto">
              Hệ thống tri thức <br />
              Tôn giáo
            </h2>
            <p className="text-gray-400 text-xs md:text-sm max-w-md mx-auto leading-relaxed">
              Khám phá từng chủ đề thông qua các điểm tương tác xung quanh Trống Đồng để tìm hiểu quan điểm, bản chất, nguồn gốc và chính sách tôn giáo.
            </p>
          </div>

          {/* Interactive Knowledge Map */}
          <KnowledgeMap
            activeNodeId={activeNodeId}
            completedNodes={completedNodes}
            onNodeClick={handleNodeClick}
            items={items}
          />
        </div>

        {/* Right Panel (Slide-out Detail Codex) */}
        <AnimatePresence>
          {activeNode && (
            <DetailPanel
              activeNode={activeNode}
              completedNodes={completedNodes}
              currentQuizIndex={currentQuizIndex}
              selectedOption={selectedOption}
              quizState={quizState}
              onOptionSelect={handleOptionSelect}
              onClose={handleClosePanel}
              onPrev={handlePrev}
              onNext={handleNext}
              isAllCompleted={isAllCompleted}
              totalTopics={items.length}
            />
          )}
        </AnimatePresence>

        {/* Mobile bottom sheet backdrop overlay */}
        <AnimatePresence>
          {activeNodeId && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={handleClosePanel}
              className="lg:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-[45] pointer-events-auto cursor-pointer"
            />
          )}
        </AnimatePresence>

      </div>

      {/* Completion Ceremony Overlay (Popup when 5/5 completed) */}
      <AnimatePresence>
        {isAllCompleted && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md pointer-events-auto"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0c0c14] border border-[#eed7a1]/50 rounded-3xl p-10 max-w-lg text-center shadow-[0_0_50px_rgba(238,215,161,0.25)] flex flex-col items-center gap-6 relative"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(238,215,161,0.15)_0%,transparent_70%)] pointer-events-none" />
              
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-[#eed7a1] to-[#b38f4d] flex items-center justify-center shadow-lg shadow-yellow-500/20 text-[#0c0c14]"
              >
                <Award className="w-12 h-12" />
              </motion.div>

              <div>
                <span className="text-[10px] tracking-[0.25em] text-[#eed7a1] font-bold uppercase block mb-1">Thành tựu vinh dự</span>
                <h3 className="text-3xl font-serif text-white font-black uppercase leading-tight">Học Giả MLN</h3>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed">
                Xin chúc mừng! Bạn đã hoàn thành xuất sắc tất cả 5 chủ đề và trả lời chính xác toàn bộ 15 câu hỏi trắc nghiệm về thế giới quan tôn giáo và chính sách tín ngưỡng.
              </p>

              <div className="w-full flex justify-center gap-4 mt-2">
                <button
                  onClick={() => setCompletedNodes([])}
                  className="px-5 py-2.5 rounded-xl border border-white/10 text-xs text-gray-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer font-bold uppercase tracking-wider"
                >
                  Luyện tập lại
                </button>
                <button
                  onClick={() => {
                    setActiveNodeId(null);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#eed7a1] to-[#cba358] text-xs text-slate-950 hover:brightness-110 transition-all cursor-pointer font-bold uppercase tracking-wider shadow-lg shadow-yellow-600/25"
                >
                  Hoàn tất
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
