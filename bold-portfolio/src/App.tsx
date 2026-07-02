import { useState } from "react";
import { ArrowUpRight, Home, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Route } from "./types";
import WorkView from "./components/WorkView";
import AboutView from "./components/AboutView";
import ArchiveView from "./components/ArchiveView";
import ContactView from "./components/ContactView";

export default function App() {
  const [activeRoute, setActiveRoute] = useState<Route>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Helper to determine link styling based on active route
  const getNavLinkClass = (route: Route) => {
    const base = "text-xs uppercase tracking-[0.3em] font-semibold transition-colors duration-300 pb-1 cursor-pointer";
    if (activeRoute === route) {
      return `${base} text-[#FF4D00] border-b-2 border-[#FF4D00]`;
    }
    return `${base} text-[#888] hover:text-[#F2F2F2]`;
  };

  const handleNavClick = (route: Route) => {
    setActiveRoute(route);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F2F2F2] font-sans p-4 md:p-8 lg:p-12 selection:bg-[#FF4D00] selection:text-white">
      <div className="flex flex-col h-full min-h-[calc(100vh-2rem)] md:min-h-[calc(100vh-4rem)] lg:min-h-[calc(100vh-6rem)] border-4 md:border-8 border-[#1A1A1A] p-6 md:p-8 lg:p-12 relative overflow-hidden">
        
        {/* Header Section */}
        <header className="flex justify-between items-start w-full mb-16 md:mb-12 relative z-20">
          <div 
            onClick={() => handleNavClick("home")} 
            className="flex flex-col cursor-pointer group select-none"
            id="brand-header-logo"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-[#888] mb-1 group-hover:text-[#FF4D00] transition-colors font-mono">Elara Vance</span>
            <span className="text-sm font-medium uppercase tracking-widest text-[#F2F2F2] group-hover:text-white">New York — London</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-12 items-center">
            <span 
              onClick={() => handleNavClick("home")} 
              className={getNavLinkClass("home")}
              id="nav-home"
            >
              Home
            </span>
            <span 
              onClick={() => handleNavClick("work")} 
              className={getNavLinkClass("work")}
              id="nav-work"
            >
              Work
            </span>
            <span 
              onClick={() => handleNavClick("about")} 
              className={getNavLinkClass("about")}
              id="nav-about"
            >
              About
            </span>
            <span 
              onClick={() => handleNavClick("archive")} 
              className={getNavLinkClass("archive")}
              id="nav-archive"
            >
              Archive
            </span>
            <span 
              onClick={() => handleNavClick("contact")} 
              className={getNavLinkClass("contact")}
              id="nav-contact"
            >
              Contact
            </span>
          </nav>

          {/* Mobile Navigation Trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden text-[#F2F2F2] hover:text-[#FF4D00] transition-colors p-2 z-30"
            aria-label="Toggle navigation menu"
            id="mobile-menu-trigger"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        {/* Mobile Navigation Menu Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-0 bg-[#0A0A0A] border-b-4 border-[#1A1A1A] z-10 px-8 pt-28 pb-12 flex flex-col gap-6 md:hidden"
              id="mobile-navigation-panel"
            >
              <span 
                onClick={() => handleNavClick("home")} 
                className="text-lg uppercase tracking-[0.2em] font-bold text-white hover:text-[#FF4D00] transition-colors"
              >
                Home
              </span>
              <span 
                onClick={() => handleNavClick("work")} 
                className="text-lg uppercase tracking-[0.2em] font-bold text-white hover:text-[#FF4D00] transition-colors"
              >
                Work
              </span>
              <span 
                onClick={() => handleNavClick("about")} 
                className="text-lg uppercase tracking-[0.2em] font-bold text-white hover:text-[#FF4D00] transition-colors"
              >
                About
              </span>
              <span 
                onClick={() => handleNavClick("archive")} 
                className="text-lg uppercase tracking-[0.2em] font-bold text-white hover:text-[#FF4D00] transition-colors"
              >
                Archive
              </span>
              <span 
                onClick={() => handleNavClick("contact")} 
                className="text-lg uppercase tracking-[0.2em] font-bold text-white hover:text-[#FF4D00] transition-colors"
              >
                Contact
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content Area with Page Transitions */}
        <div className="flex-grow flex flex-col relative z-0 justify-center">
          <AnimatePresence mode="wait">
            <motion.main 
              key={activeRoute}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex flex-col flex-grow justify-center"
              id={`main-view-${activeRoute}`}
            >
              {activeRoute === "home" && (
                <div className="py-12 md:py-0">
                  <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 md:mb-2 gap-6 md:gap-0">
                    <span className="text-6xl md:text-8xl lg:text-[140px] xl:text-[180px] leading-[0.85] md:leading-[0.8] font-bold tracking-tighter select-none">ELARA</span>
                    <div className="max-w-[280px] md:pb-6">
                      <p className="text-sm leading-relaxed text-[#AAA]">
                        Multidisciplinary designer specializing in digital architecture and visual identity systems. Redefining the intersection of utility and high-end aesthetics.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row md:items-start justify-between border-t border-[#333] pt-6 md:pt-8 gap-6 md:gap-0">
                    <div className="flex flex-col gap-1 order-2 md:order-1">
                      <span className="text-xs uppercase tracking-[0.2em] text-[#888]">Portfolio '24</span>
                      <span 
                        onClick={() => handleNavClick("work")}
                        className="text-sm italic font-serif text-[#FF4D00] cursor-pointer hover:underline flex items-center gap-1.5"
                      >
                        Selected Works <ArrowUpRight size={14} />
                      </span>
                    </div>
                    <span className="text-6xl md:text-8xl lg:text-[140px] xl:text-[180px] leading-[0.85] md:leading-[0.8] font-bold tracking-tighter select-none order-1 md:order-2">VANCE</span>
                  </div>
                </div>
              )}

              {activeRoute === "work" && <WorkView />}
              {activeRoute === "about" && <AboutView />}
              {activeRoute === "archive" && <ArchiveView />}
              {activeRoute === "contact" && <ContactView />}
            </motion.main>
          </AnimatePresence>
        </div>

        {/* Footer Navigation Section */}
        <footer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 md:mt-24 pt-8 border-t border-[#333] relative z-10">
          <div 
            onClick={() => handleNavClick("work")} 
            className="flex flex-col group cursor-pointer"
            id="footer-project-1"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] mb-2 group-hover:text-[#FF4D00] transition-colors font-mono">Project 01</span>
            <span className="text-sm font-medium">Oasis Mobile App</span>
            <span className="text-xs text-[#888] mt-1">UX Architecture</span>
          </div>
          <div 
            onClick={() => handleNavClick("work")} 
            className="flex flex-col group cursor-pointer"
            id="footer-project-2"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] mb-2 group-hover:text-[#FF4D00] transition-colors font-mono">Project 02</span>
            <span className="text-sm font-medium">Hyperion Brand</span>
            <span className="text-xs text-[#888] mt-1">Identity System</span>
          </div>
          <div 
            onClick={() => handleNavClick("work")} 
            className="flex flex-col group cursor-pointer"
            id="footer-project-3"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] mb-2 group-hover:text-[#FF4D00] transition-colors font-mono">Project 03</span>
            <span className="text-sm font-medium">Vertex Platform</span>
            <span className="text-xs text-[#888] mt-1">Web Development</span>
          </div>
          <div className="flex sm:col-span-2 lg:col-span-1 lg:justify-end items-end mt-4 lg:mt-0">
            <div 
              onClick={() => handleNavClick("contact")} 
              className="w-16 h-16 rounded-full border border-[#333] flex items-center justify-center hover:bg-[#F2F2F2] hover:text-[#0A0A0A] cursor-pointer transition-all duration-300 hover:scale-105"
              id="footer-contact-button"
            >
              <ArrowUpRight strokeWidth={1.5} size={24} />
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
