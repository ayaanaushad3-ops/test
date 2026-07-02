import { timelineItems, disciplines, tools } from "../data";
import { motion } from "motion/react";
import { Briefcase, Compass, Cpu, Layers } from "lucide-react";

export default function AboutView() {
  return (
    <div className="flex flex-col flex-grow justify-between py-4">
      {/* Page Title */}
      <div className="mb-12">
        <span className="text-xs uppercase tracking-[0.3em] text-[#888] block mb-2">Philosophy & Background</span>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase select-none">
          About Me
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
        {/* Left Column: Biography & Core Values */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-xl leading-relaxed text-[#F2F2F2] font-medium tracking-tight mb-8">
              "Redefining modern systems by fusing sharp architectural aesthetics with hyper-focused digital utility."
            </p>
            <p className="text-sm leading-relaxed text-[#AAA] mb-8">
              I am a multidisciplinary digital architect and visual identity specialist based in New York and London. For over six years, I have collaborated with cutting-edge startups, research labs, and lifestyle brands to engineer highly optimized interfaces, interactive design blueprints, and bold corporate visual assets.
            </p>
            <p className="text-sm leading-relaxed text-[#AAA] mb-12">
              My philosophy rejects visual noise and decorative excess. Every line, spacer, color value, and typeface weight must serve a concrete functional or semantic objective.
            </p>
          </div>

          {/* Disciplines */}
          <div className="border-t border-[#222] pt-8">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] block mb-4 font-mono">Disciplines</span>
            <ul className="space-y-3">
              {disciplines.map((discipline, index) => (
                <li key={index} className="flex items-center gap-3 text-xs uppercase tracking-wider text-[#AAA]">
                  <span className="w-1.5 h-1.5 bg-[#FF4D00] rounded-full"></span>
                  {discipline}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Experience Timeline & System Tools */}
        <div className="lg:col-span-7 flex flex-col gap-12">
          {/* Work History */}
          <div className="border border-[#222] p-8 bg-[#0F0F0F]">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] block mb-6 font-mono">Professional History</span>
            <div className="space-y-8">
              {timelineItems.map((item, index) => (
                <div key={index} className="relative pl-6 border-l border-[#333] last:pb-0 group">
                  {/* Indicator Dot */}
                  <div className="absolute -left-[4.5px] top-1 w-2 h-2 rounded-full bg-[#333] group-hover:bg-[#FF4D00] transition-colors"></div>
                  
                  <span className="text-xs text-[#FF4D00] font-mono block mb-1">{item.period}</span>
                  <h4 className="text-base font-semibold uppercase tracking-tight text-[#F2F2F2]">
                    {item.title}
                  </h4>
                  <span className="text-xs text-[#888] font-medium block mb-2">{item.company}</span>
                  <p className="text-xs text-[#AAA] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Stack */}
          <div className="border border-[#222] p-8 bg-[#0F0F0F]">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] block mb-6 font-mono">System Stack & Tech</span>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="text-xs border border-[#222] px-3 py-1.5 text-[#AAA] bg-[#0A0A0A] hover:text-[#FF4D00] hover:border-[#FF4D00] cursor-default transition-all duration-300 uppercase tracking-wider font-mono"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
