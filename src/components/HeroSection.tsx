"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const headline = "WELCOME ITZFIZZ";
  const letters = headline.split("");

  useGSAP(
    () => {
      const car = carRef.current;
      const trail = trailRef.current;
      const spans = headlineRef.current?.querySelectorAll("span");

      if (!car || !trail || !spans) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=3000",
          scrub: 1,
          pin: trackRef.current,
          onUpdate: (self) => {
            // Logic to reveal letters as car passes them
            const progress = self.progress;
            const containerWidth = window.innerWidth;
            const carX = progress * containerWidth;

            spans.forEach((span) => {
              const rect = span.getBoundingClientRect();
              const spanCenter = rect.left + rect.width / 2;
              
              if (carX > spanCenter) {
                span.classList.add("revealed");
              } else {
                span.classList.remove("revealed");
              }
            });
          },
        },
      });

      // Car movement
      tl.to(car, {
        x: "100vw",
        ease: "none",
      }, 0);

      // Trail width
      tl.to(trail, {
        width: "100vw",
        ease: "none",
      }, 0);

      // Stat 1: Top Left
      tl.fromTo(".stat-1", 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 0.2 }, 
        0.1
      ).to(".stat-1", { opacity: 0, y: -50 }, 0.3);

      // Stat 2: Bottom Center
      tl.fromTo(".stat-2", 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 0.2 }, 
        0.35
      ).to(".stat-2", { opacity: 0, y: -50 }, 0.55);

      // Stat 3: Top Right
      tl.fromTo(".stat-3", 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 0.2 }, 
        0.6
      ).to(".stat-3", { opacity: 0, y: -50 }, 0.8);

      // Stat 4: Bottom Left
      tl.fromTo(".stat-4", 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 0.2 }, 
        0.85
      );

    },
    { scope: containerRef }
  );

  return (
    <div className="hero-container" ref={containerRef}>
      <div className="track-section" ref={trackRef}>
        
        {/* Background Letters */}
        <h1 className="headline-bg" ref={headlineRef}>
          {letters.map((l, i) => (
            <span key={i} className={l === " " ? "mx-4" : ""}>
              {l === " " ? "\u00A0" : l}
            </span>
          ))}
        </h1>

        {/* The Road */}
        <div className="road">
          <div className="trail" ref={trailRef}></div>
          
          <div className="car-container" ref={carRef}>
            {/* Top Down Car SVG (Orange McLaren Style) */}
            <svg viewBox="0 0 100 200" width="80" height="160" className="rotate-90">
                {/* Shadow */}
                <rect x="5" y="10" width="90" height="185" rx="20" fill="rgba(0,0,0,0.2)" filter="blur(4px)" />
                {/* Main Body */}
                <path d="M10,40 Q10,10 50,10 Q90,10 90,40 L90,160 Q90,190 50,190 Q10,190 10,160 Z" fill="#fa7328" />
                {/* Windshield */}
                <path d="M20,60 Q20,40 50,40 Q80,40 80,60 L75,90 Q75,100 50,100 Q25,100 25,90 Z" fill="#1e1e1e" />
                {/* Side Mirrors */}
                <rect x="0" y="70" width="10" height="20" rx="5" fill="#fa7328" />
                <rect x="90" y="70" width="10" height="20" rx="5" fill="#fa7328" />
                {/* Vents/Details */}
                <rect x="30" y="20" width="40" height="10" rx="2" fill="#333" opacity="0.5" />
                <rect x="30" y="170" width="40" height="10" rx="2" fill="#333" opacity="0.5" />
            </svg>
          </div>
        </div>

        {/* Stats Layers */}
        <div className="stat-box stat-1 bg-[#def54f] top-[15%] left-[10%]">
          <p className="stat-number">58%</p>
          <p className="stat-label">Increase in pick up point use</p>
        </div>

        <div className="stat-box stat-2 bg-[#6ac9ff] bottom-[15%] left-[30%]">
          <p className="stat-number">23%</p>
          <p className="stat-label">Decreased in customer phone calls</p>
        </div>

        <div className="stat-box stat-3 bg-[#333] text-white top-[15%] right-[20%]">
          <p className="stat-number">27%</p>
          <p className="stat-label">Increase in pick up point use</p>
        </div>

        <div className="stat-box stat-4 bg-[#fa7328] bottom-[15%] right-[10%]">
          <p className="stat-number">40%</p>
          <p className="stat-label">Decreased in customer phone calls</p>
        </div>

      </div>
    </div>
  );
}
