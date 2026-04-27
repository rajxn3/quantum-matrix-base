import { useRef, useState, useEffect } from "react";

function WodTicker({ wod_text }) {
  const tickerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [offset, setOffset] = useState(0);
  const animFrameRef = useRef(null);
  const lastTimeRef = useRef(null);
  const speedPx = 60;

  const displayText = wod_text || "5 Rounds: 400m Run · 15 Kettlebell Swings (24/16kg) · 10 Pull-Ups · 20 Box Jumps (24/20in) · Rest 90s";

  useEffect(() => {
    const ticker = tickerRef.current;
    if (!ticker) return;

    const fullWidth = ticker.scrollWidth / 2;

    const animate = (timestamp) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const delta = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      if (!isPaused) {
        setOffset((prev) => {
          const next = prev + speedPx * delta;
          return next >= fullWidth ? 0 : next;
        });
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPaused]);

  const handleMouseEnter = () => {
    setIsPaused(true);
    lastTimeRef.current = null;
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    lastTimeRef.current = null;
  };

  return (
    <div
      className="w-full bg-black border-b-4 overflow-hidden flex items-center"
      style={{ height: "60px", borderBottomColor: "#FFD600" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label="Today's WOD Ticker"
      role="marquee"
    >
      <div
        className="flex-shrink-0 flex items-center px-6 border-r-2 h-full z-10 bg-black"
        style={{ borderRightColor: "#FFD600" }}
      >
        <span
          className="font-inter text-xs font-black tracking-[0.2em] uppercase whitespace-nowrap"
          style={{ color: "#FFD600" }}
        >
          TODAY&rsquo;S WOD:
        </span>
      </div>

      <div className="flex-1 overflow-hidden h-full flex items-center relative">
        <div
          ref={tickerRef}
          className="flex items-center whitespace-nowrap h-full"
          style={{ transform: `translateX(-${offset}px)` }}
        >
          <span
            className="font-inter text-2xl font-bold uppercase tracking-wide pr-24"
            style={{
              color: "#FFFFFF",
              textShadow: "0 0 12px rgba(255,255,255,0.25), 0 0 24px rgba(255,214,0,0.12)",
            }}
          >
            {displayText}
          </span>
          <span
            className="font-inter text-2xl font-bold uppercase tracking-wide pr-24"
            style={{
              color: "#FFFFFF",
              textShadow: "0 0 12px rgba(255,255,255,0.25), 0 0 24px rgba(255,214,0,0.12)",
            }}
          >
            {displayText}
          </span>
        </div>
      </div>
    </div>
  );
}

export default WodTicker;
