import { useState } from "react";
import { Project } from "../types";
import { featuredProjects } from "../data";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, X, ArrowUpRight, Code, ShieldCheck, Heart } from "lucide-react";

export default function WorkView() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="flex flex-col flex-grow justify-between py-4">
      {/* Page Title */}
      <div className="mb-12">
        <span className="text-xs uppercase tracking-[0.3em] text-[#888] block mb-2">Portfolio '24</span>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase select-none">
          Selected Works
        </h2>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {featuredProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="group flex flex-col justify-between border border-[#222] hover:border-[#F2F2F2] p-8 bg-[#0F0F0F] transition-all duration-300 min-h-[350px] relative cursor-pointer"
            onClick={() => setSelectedProject(project)}
            id={`project-card-${project.id}`}
          >
            {/* Project Frame Details */}
            <div className="flex justify-between items-start mb-8">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] group-hover:text-[#FF4D00] transition-colors font-mono">
                {project.number}
              </span>
              <span className="text-xs text-[#888] font-mono">{project.year}</span>
            </div>

            {/* Title & Short Description */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold uppercase tracking-tight mb-2 group-hover:translate-x-1 transition-transform duration-300">
                {project.title}
              </h3>
              <p className="text-xs text-[#888] line-clamp-2 leading-relaxed">
                {project.subtitle}
              </p>
            </div>

            {/* Category and View Trigger */}
            <div className="flex justify-between items-center border-t border-[#222] pt-6 mt-auto">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-wider text-[#555]">Discipline</span>
                <span className="text-xs font-medium text-[#AAA]">{project.category}</span>
              </div>
              <div className="w-10 h-10 rounded-full border border-[#222] group-hover:border-[#F2F2F2] group-hover:bg-[#F2F2F2] group-hover:text-[#0A0A0A] flex items-center justify-center transition-all duration-300">
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detailed Case Study Panel */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0A0A0A]/95 backdrop-blur-md z-50 flex justify-end p-4 md:p-8 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ x: "100%", opacity: 0.8 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.8 }}
              transition={{ type: "spring", damping: 30, stiffness: 150 }}
              className="bg-[#0F0F0F] border border-[#222] w-full max-w-2xl h-full p-8 md:p-12 lg:p-16 flex flex-col justify-between overflow-y-auto relative selection:bg-[#FF4D00] selection:text-white"
              onClick={(e) => e.stopPropagation()}
              id={`detail-panel-${selectedProject.id}`}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-8 right-8 text-[#888] hover:text-[#F2F2F2] hover:rotate-90 transition-all duration-300 p-2"
                aria-label="Close details"
                id="close-detail-button"
              >
                <X size={20} />
              </button>

              <div>
                {/* Header Metadata */}
                <div className="flex items-center gap-4 mb-8 text-xs text-[#FF4D00] font-mono">
                  <span>{selectedProject.number}</span>
                  <span className="text-[#333]">•</span>
                  <span>{selectedProject.year}</span>
                </div>

                {/* Big Bold Project Title */}
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-8 leading-none">
                  {selectedProject.title}
                </h2>

                {/* Project Brief Info Row */}
                <div className="grid grid-cols-2 gap-6 border-y border-[#222] py-6 mb-8">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] block mb-1">Client</span>
                    <span className="text-sm font-medium text-[#F2F2F2]">{selectedProject.client}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] block mb-1">Role</span>
                    <span className="text-sm font-medium text-[#F2F2F2]">{selectedProject.role}</span>
                  </div>
                </div>

                {/* Big Description Paragraph */}
                <div className="mb-10">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] block mb-3">Overview</span>
                  <p className="text-base leading-relaxed text-[#AAA]">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Tags / Skills Employed */}
                <div className="mb-10">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] block mb-3">Key Solutions</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs border border-[#222] px-3 py-1 text-[#888] bg-[#0A0A0A] uppercase tracking-wider font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Project External Link */}
              <div className="pt-8 border-t border-[#222] mt-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex flex-col">
                  <span className="text-xs font-mono text-[#555]">Need similar work?</span>
                  <span className="text-xs text-[#888]">Let's construct a design blueprint together.</span>
                </div>
                <a
                  href={selectedProject.link || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#FF4D00] hover:text-white transition-colors group"
                >
                  Launch Live Preview
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
