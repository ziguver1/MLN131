import { motion } from 'framer-motion';
import content from '../data/content.json';

export default function AISection() {
  const aiTools = (content as any).aiTools || [];

  return (
    <section id="ai" className="relative w-full min-h-screen py-20 overflow-hidden bg-slate-950 flex flex-col justify-center">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950 pointer-events-none" />
      
      {/* Decorative glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-900/80 border border-slate-800 rounded-full text-xs font-semibold text-indigo-400 mb-4 backdrop-blur-sm">
            Công Nghệ AI
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-black tracking-wide mb-4 text-white uppercase leading-tight">
            AI Trong Dự Án
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Sử dụng các công cụ AI tiên tiến để hỗ trợ nghiên cứu và phát triển dự án
          </p>
        </div>

        {/* AI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {aiTools.map((tool: any, index: number) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="relative h-full p-8 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm overflow-hidden hover:border-slate-700 transition-all duration-300">
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className="relative z-10 text-5xl mb-6">{tool.icon}</div>
                
                {/* Title */}
                <h3 className="relative z-10 text-2xl font-bold text-white mb-3">
                  {tool.title}
                </h3>
                
                {/* Description */}
                <p className="relative z-10 text-slate-400 leading-relaxed">
                  {tool.description}
                </p>

                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${tool.color} opacity-20 blur-xl`} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
