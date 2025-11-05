"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function ManageInOnePlace() {
  const [skew, setSkew] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const mouseX = e.clientX;
      
      // Calculate distance from center (-1 to 1)
      const distanceFromCenter = (mouseX - centerX) / (rect.width / 2);
      
      // Apply skew: right (negative) = negative skew, left (positive) = positive skew
      // Max skew angle: ±5 degrees
      const maxSkew = 5;
      setSkew(distanceFromCenter * maxSkew);
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener("mousemove", handleMouseMove);
      section.addEventListener("mouseleave", () => setSkew(0));
    }

    return () => {
      if (section) {
        section.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-6 md:px-12 lg:px-24 overflow-x-hidden hidden">
      <div className="text-center mb-16">
        <p className="text-sm md:text-base text-white mb-1 uppercase">
          BUY, STORE & SELL
        </p>
        <h2 className="text-4xl md:text-[42px] font-bold text-transparent font-radial mb-1">
          Manage Transactions In One Place
        </h2>
        <p className="text-lg text-white/70">
          Track and control every move from a single dashboard.
        </p>
      </div>

      {/* Dashboard UI */}
      <div className="max-w-7xl mx-auto">
        <div className="relative" style={{ overflow: 'hidden' }}>
          <div
            style={{
              transform: `skew(${skew}deg, 0)`,
              transition: 'transform 0.1s ease-out'
            }}
          >
            <Image
              src="/assets/images/ui.png"
              alt="Dashboard UI"
              width={1200}
              height={800}
              className="w-full h-auto"
            />
          </div>
          <div className="earn-crypto-circel-shape" />
        </div>
      </div>
    </section>
  );
}

