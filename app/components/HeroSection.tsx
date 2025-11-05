"use client";

import SplineBackground from "./SplineBackground";
import Button from "./ui/Button";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background Video and Spline Container */}
      <div className="absolute inset-0 z-0">
        {/* Video Background - Full width and height */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/assets/videos/hero.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Spline Element Container - Positioned at bottom */}
        <div className="absolute inset-0 -bottom-40 md:left-24 2xl:bottom-0 z-10 flex items-end justify-center">
          <SplineBackground />
        </div>
        
        {/* Dark gradient overlay */}
      </div>

      {/* Main Content */}
      <div className="relative z-30 flex-1 flex flex-col items-center justify-start mt-0 px-6 md:px-12 lg:px-24 pb-20 pt-[140px] 2xl:pt-[190px]">
        <div className="text-center max-w-5xl font-inter-tight flex flex-col items-center justify-center">
            <div className="flex items-center justify-center gap-2 mb-2">
                <p className="text-xs md:text-[12px] font-medium tracking-wider mb-0 text-[#ffffffb3] text-nowrap">
                    Swap, trade, and explore the crypto markets in real time.
                </p>
                <img src="https://cdn.prod.website-files.com/68d5971e3d7c9adc86fafe0a/68d597203d7c9adc86faff74_Crypto%20Trading%20Emoji.png" loading="lazy" alt="" className="crypto-trading-emoji h-3"></img>
            </div>
          <h1 className="text-3xl md:text-[40px] 2xl:text-[60px] font-medium mb-12 leading-tight md:leading-[48px] 2xl:leading-[70px] text-white">
            <span className="text-transparent font-radial font-bold">Next-generation </span><br />
            <span className="font-normal">decentralized exchange</span><br />
            <span className="font-bold"> (DEX)</span>
          </h1>
          
          {/* Email Input */}
          <div className="flex flex-col sm:flex-row mx-auto gap-0">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6! py-1.5 md:py-0 bg-white/05 text-sm backdrop-blur-sm border border-[#96f0484f] rounded-lg rounded-b-none md:rounded-l-lg md:rounded-r-none text-white placeholder:text-white/60 focus:outline-none transition-colors min-w-[230px]! 2xl:min-w-[450px]!"
            />
            <Button
              variant="glow"
              className="text-sm py-1.5 md:py-[7px]! rounded-lg rounded-t-none! md:rounded-t-lg! md:rounded-l-none! bg-[#96f04810]"
            >
              Join the waitlist
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

