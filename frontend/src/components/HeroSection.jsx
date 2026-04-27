import { useState } from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

export default function HeroSection({
  headline = "Chicago’s Top-Rated CrossFit Box — Start Your Free Week",
  hero_image_src = "https://images.pexels.com/photos/9958668/pexels-photo-9958668.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  cta_text = "Claim Your Free Week",
  cta_action,
}) {
  const [jumped, setJumped] = useState(false);
  const [hovered, setHovered] = useState(false);

  const parts = headline.split("Free Week");
  const hasFreeWeek = parts.length > 1;

  function handleCtaClick() {
    setJumped(true);
    setTimeout(() => setJumped(false), 600);
    if (typeof cta_action === "function") {
      cta_action();
    } else {
      const target = document.getElementById("trial");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  }

  const ArrowRight = Icons["ArrowRight"] || Icons["HelpCircle"];
  const Zap = Icons["Zap"] || Icons["HelpCircle"];

  return (
    <section className="relative w-full min-h-[60vh] bg-[#111111] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">

          <motion.div
            className="flex flex-col gap-8 z-10"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.55, ease: "easeOut" }}
              className="inline-flex items-center gap-2 bg-[#FFD600]/10 border border-[#FFD600]/30 rounded-full px-4 py-2 w-fit"
            >
              <Zap size={14} className="text-[#FFD600]" />
              <span className="font-inter text-[#FFD600] text-xs font-semibold uppercase tracking-widest">
                No Contract. No Excuses.
              </span>
            </motion.div>

            <h1
              className="font-anton uppercase text-white text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight"
              style={{ textShadow: "2px 4px 24px rgba(0,0,0,0.55)" }}
            >
              {hasFreeWeek ? (
                <>
                  {parts[0]}
                  <span className="bg-[#FFD600] text-[#111111] px-2 py-0.5 mx-1 inline-block skew-x-[-2deg]">
                    Free Week
                  </span>
                  {parts[1]}
                </>
              ) : (
                headline
              )}
            </h1>

            <p className="font-inter text-white/60 text-base md:text-lg leading-relaxed max-w-md">
              Forged in sweat, built for results. Join hundreds of athletes who transformed their lives at Chicago&apos;s most results-driven CrossFit facility.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <motion.button
                onClick={handleCtaClick}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                animate={jumped ? { y: [-12, 0] } : { y: 0 }}
                transition={jumped ? { duration: 0.45, ease: "easeOut" } : {}}
                className={`
                  relative inline-flex items-center gap-3 rounded-full
                  px-8 py-4 text-base font-anton uppercase tracking-widest
                  border-2 border-[#FFD600] cursor-pointer
                  transition-all duration-200
                  focus:outline-none focus:ring-4 focus:ring-[#FFD600]/40
                  ${hovered
                    ? "bg-[#111111] text-[#FFD600] shadow-[0_0_24px_4px_rgba(255,214,0,0.25)]"
                    : "bg-[#FFD600] text-[#111111] shadow-[4px_4px_0px_0px_#000000]"}
                `}
                aria-label={cta_text}
              >
                <span>{cta_text}</span>
                <ArrowRight
                  size={18}
                  className={`transition-transform duration-200 ${hovered ? "translate-x-1" : ""}`}
                />
              </motion.button>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["AB", "KL", "MR"].map((initials) => (
                    <div
                      key={initials}
                      className="w-8 h-8 rounded-full bg-[#222222] border-2 border-[#FFD600] flex items-center justify-center"
                    >
                      <span className="font-inter text-[10px] font-bold text-[#FFD600]">{initials}</span>
                    </div>
                  ))}
                </div>
                <span className="font-inter text-white/50 text-sm">
                  <span className="text-white font-semibold">400+</span> athletes trained
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 pt-2">
              {[
                { label: "Years Operating", value: "8+" },
                { label: "Avg. Class Size", value: "12" },
                { label: "Coaches", value: "6" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <span className="font-anton text-[#FFD600] text-3xl leading-none">{stat.value}</span>
                  <span className="font-inter text-white/40 text-xs uppercase tracking-widest">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative w-full min-h-[360px] md:min-h-[520px] rounded-[24px] overflow-hidden border border-white/10 shadow-[8px_8px_0px_0px_#FFD600]"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
          >
            <img
              src={hero_image_src}
              alt="Forge Gym Labs CrossFit floor with barbells and weights"
              className="absolute inset-0 w-full h-full object-cover z-0"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/800x600/222222/FFD600?text=FORGE+GYM";
              }}
            />

            <div className="absolute inset-0 z-10 bg-gradient-to-br from-[#111111]/40 via-transparent to-[#111111]/60" />

            <div
              className="absolute inset-0 z-20 opacity-[0.06]"
              style={{
                backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.08) 3px, rgba(255,255,255,0.08) 4px), repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(255,255,255,0.04) 3px, rgba(255,255,255,0.04) 4px)`,
                backgroundSize: "8px 8px",
              }}
            />

            <div className="absolute top-5 left-5 z-30">
              <div className="bg-[#FFD600] text-[#111111] rounded-full px-4 py-1.5 inline-flex items-center gap-2 shadow-[2px_2px_0px_0px_#000]">
                <span className="font-anton text-xs uppercase tracking-widest">Now Enrolling</span>
              </div>
            </div>

            <div className="absolute bottom-5 right-5 z-30 bg-[#111111]/80 backdrop-blur-sm border border-white/10 rounded-2xl px-5 py-4">
              <p className="font-inter text-white/40 text-xs uppercase tracking-widest mb-1">Today&apos;s WOD</p>
              <p className="font-anton text-[#FFD600] text-lg uppercase tracking-wide">Fran · 21-15-9</p>
              <p className="font-inter text-white/60 text-xs mt-0.5">Thrusters + Pull-ups</p>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 pb-6 hidden md:flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5, ease: "easeOut" }}
      >
        <a
          href="#wod"
          aria-label="Scroll to WOD section"
          className="flex flex-col items-center gap-1 group cursor-pointer"
        >
          <span className="font-inter text-white/30 text-xs uppercase tracking-[0.2em] group-hover:text-[#FFD600] transition-colors duration-200">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
          >
            <Icons.ChevronDown size={20} className="text-white/30 group-hover:text-[#FFD600] transition-colors duration-200" />
          </motion.div>
        </a>
      </motion.div>

      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-[#FFD600]/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FFD600]/3 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3" />
      </div>
    </section>
  );
}