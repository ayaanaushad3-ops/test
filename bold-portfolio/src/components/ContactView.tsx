import { useState, FormEvent } from "react";
import { Send, CheckCircle2, ArrowUpRight, Shield, Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactView() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    
    // Simulate real API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      
      // Clear fields
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    }, 1500);
  };

  return (
    <div className="flex flex-col flex-grow justify-between py-4">
      {/* Page Title */}
      <div className="mb-12">
        <span className="text-xs uppercase tracking-[0.3em] text-[#888] block mb-2">Initiate A Collaboration</span>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase select-none">
          Get In Touch
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
        {/* Left Column: Direct coordinates & Social Links */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-12">
          <div className="space-y-8">
            <p className="text-base leading-relaxed text-[#AAA]">
              Looking to construct a new visual identity system, establish a digital product architecture, or consult on an interface overhaul? Send a prompt detailing your requirements, or reach out directly below.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-xs">
                <Mail size={16} className="text-[#FF4D00]" />
                <span className="font-mono text-[#555] uppercase">Email:</span>
                <a href="mailto:elara.vance@studio.com" className="text-white hover:text-[#FF4D00] transition-colors">
                  elara.vance@studio.com
                </a>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <MapPin size={16} className="text-[#FF4D00]" />
                <span className="font-mono text-[#555] uppercase">Studio:</span>
                <span className="text-[#AAA]">SOHO, New York / Shoreditch, London</span>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <Clock size={16} className="text-[#FF4D00]" />
                <span className="font-mono text-[#555] uppercase">Hours:</span>
                <span className="text-[#AAA]">09:00 — 18:00 EST / GMT</span>
              </div>
            </div>
          </div>

          {/* Social Coordinates Link List */}
          <div className="border-t border-[#222] pt-8">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#555] block mb-4 font-mono">Digital Coordinates</span>
            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="group flex justify-between items-center text-xs uppercase tracking-wider text-[#AAA] hover:text-white border border-[#222] hover:border-[#F2F2F2] p-3 bg-[#0F0F0F] transition-all"
              >
                LinkedIn
                <ArrowUpRight size={12} className="text-[#555] group-hover:text-[#FF4D00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="group flex justify-between items-center text-xs uppercase tracking-wider text-[#AAA] hover:text-white border border-[#222] hover:border-[#F2F2F2] p-3 bg-[#0F0F0F] transition-all"
              >
                GitHub
                <ArrowUpRight size={12} className="text-[#555] group-hover:text-[#FF4D00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="group flex justify-between items-center text-xs uppercase tracking-wider text-[#AAA] hover:text-white border border-[#222] hover:border-[#F2F2F2] p-3 bg-[#0F0F0F] transition-all"
              >
                Twitter / X
                <ArrowUpRight size={12} className="text-[#555] group-hover:text-[#FF4D00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
              <a
                href="https://dribbble.com"
                target="_blank"
                rel="noreferrer"
                className="group flex justify-between items-center text-xs uppercase tracking-wider text-[#AAA] hover:text-white border border-[#222] hover:border-[#F2F2F2] p-3 bg-[#0F0F0F] transition-all"
              >
                Dribbble
                <ArrowUpRight size={12} className="text-[#555] group-hover:text-[#FF4D00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Form Submission */}
        <div className="lg:col-span-7">
          <div className="border border-[#222] p-8 md:p-10 bg-[#0F0F0F] relative">
            {submitStatus === "success" ? (
              <div className="py-12 flex flex-col items-center justify-center text-center">
                <CheckCircle2 size={48} className="text-[#FF4D00] mb-6" />
                <h3 className="text-xl font-bold uppercase tracking-tight mb-2">Message Transmitted</h3>
                <p className="text-xs text-[#AAA] max-w-sm mb-8">
                  Your inquiry has been stored securely. Elara or her client representative will review the blueprint and get in touch within 24 business hours.
                </p>
                <button
                  onClick={() => setSubmitStatus("idle")}
                  className="text-xs uppercase tracking-[0.2em] font-bold border-b border-[#F2F2F2] hover:text-[#FF4D00] hover:border-[#FF4D00] pb-1 transition-colors"
                >
                  Send another transmission
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-mono">Your Name *</label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="E.G. ALEX MORGAN"
                      className="w-full bg-[#0A0A0A] border border-[#222] focus:border-[#FF4D00] py-3 px-4 text-xs font-mono uppercase tracking-wider text-white outline-none transition-colors"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-mono">Your Email *</label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="E.G. ALEX@VERTEX.COM"
                      className="w-full bg-[#0A0A0A] border border-[#222] focus:border-[#FF4D00] py-3 px-4 text-xs font-mono uppercase tracking-wider text-white outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Subject Field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-mono">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="E.G. BRAND OVERHAUL / DESIGN CONSULTATION"
                    className="w-full bg-[#0A0A0A] border border-[#222] focus:border-[#FF4D00] py-3 px-4 text-xs font-mono uppercase tracking-wider text-white outline-none transition-colors"
                  />
                </div>

                {/* Message Field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-mono">Inquiry Details *</label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="DETAIL YOUR TIMELINES, TARGET OBJECTIVES, AND SCOPE WORK..."
                    className="w-full bg-[#0A0A0A] border border-[#222] focus:border-[#FF4D00] py-3 px-4 text-xs font-mono uppercase tracking-wider text-white outline-none transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Submit Action */}
                <div className="flex justify-between items-center pt-4 border-t border-[#222]">
                  <span className="text-[10px] uppercase tracking-wider text-[#555] flex items-center gap-1.5 font-mono">
                    <Shield size={12} className="text-[#FF4D00]" /> Secure connection
                  </span>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold border border-[#F2F2F2] hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-white px-6 py-3 transition-all duration-300 disabled:opacity-50"
                  >
                    {isSubmitting ? "TRANSMITTING..." : "TRANSMIT MESSAGE"}
                    <Send size={12} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
