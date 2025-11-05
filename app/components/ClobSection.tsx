"use client";

import { GlowCardLight } from "./ui/GlowCardLight";

export default function ClobSection() {
  return (
    <section id="clob" className="py-24 px-6 md:px-12 lg:px-24 2xl:px-0 overflow-hidden max-w-[1350px] mx-auto hidden!">
      <div className="mb-10">
        <p className="font-inter-tight text-[9px] 2xl:text-[10px] tracking-wide text-[#96f048] uppercase mb-1">Orderbook Engine</p>
        <h2 className="text-3xl md:text-[16px] 2xl:text-[31px] font-bold text-transparent font-radial mb-2">CLOB Matching Engine</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Text card */}
        <div className="order-2 md:order-1 h-auto">
          <div className="relative z-10 bg-[#101010] backdrop-blur-sm rounded-2xl overflow-hidden border border-[#202020] transition-all duration-300 shadow-lg shadow-black/30 h-auto flex flex-col">
            <div className="flex-1 h-full w-full p-6 md:p-8">
              <h3 className="text-3xl md:text-[16px] 2xl:text-[26px] text-white font-inter-tight font-semibold mb-3">
                Pro‑grade execution on a decentralized backbone
              </h3>
              <p className="font-inter-tight text-[10px] 2xl:text-[14px] text-white/70 leading-4 2xl:leading-6 mb-6">
                A Central Limit Order Book aggregates liquidity for tighter spreads and fair, deterministic matching.
                Built for performance without sacrificing transparency.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 text-white/80 font-inter-tight">
                <div className="relative z-10 bg-[#101010] backdrop-blur-sm rounded-xl overflow-hidden border border-[#202020] shadow-lg shadow-black/30 p-3 2xl:p-4">
                  <p className="font-semibold text-white mb-1 text-[10px] 2xl:text-[14px]">Deterministic Fills</p>
                  <p className="text-[10px] 2xl:text-[11px] leading-4">Predictable settlement with price‑time priority.</p>
                </div>
                <div className="relative z-10 bg-[#101010] backdrop-blur-sm rounded-xl overflow-hidden border border-[#202020] shadow-lg shadow-black/30 p-3 2xl:p-4">
                  <p className="font-semibold text-white mb-1 text-[10px] 2xl:text-[14px]">Deep Liquidity</p>
                  <p className="text-[10px] 2xl:text-[11px] leading-4">Unified books enable competitive pricing and low slippage.</p>
                </div>
                <div className="relative z-10 bg-[#101010] backdrop-blur-sm rounded-xl overflow-hidden border border-[#202020] shadow-lg shadow-black/30 p-3 2xl:p-4">
                  <p className="font-semibold text-white mb-1 text-[10px] 2xl:text-[14px]">Low Latency</p>
                  <p className="text-[10px] 2xl:text-[11px] leading-4">Optimized routing for swift order placement and matching.</p>
                </div>
                <div className="relative z-10 bg-[#101010] backdrop-blur-sm rounded-xl overflow-hidden border border-[#202020] shadow-lg shadow-black/30 p-3 2xl:p-4">
                  <p className="font-semibold text-white mb-1 text-[10px] 2xl:text-[14px]">Transparent</p>
                  <p className="text-[10px] 2xl:text-[11px] leading-4">On‑chain verifiability for trustless execution.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video */}
        <div className="order-1 md:order-2 flex justify-center md:justify-end h-[260px]">
          <GlowCardLight className="w-full h-full">
            <div className="video-item w-full h-full relative">
              <div className="earn-crypto-circel-shape" />
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover relative z-10"
              >
                <source src="/assets/videos/video-2.mp4" type="video/mp4" />
              </video>
            </div>
          </GlowCardLight>
        </div>
      </div>
    </section>
  );
}


