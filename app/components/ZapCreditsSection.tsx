"use client";

import { Card } from "./ui/Card";
import { GlowCardLight } from "./ui/GlowCardLight";

export default function ZapCreditsSection() {
  return (
    <section id="zap-credits" className="py-24 px-6 md:px-12 lg:px-24 overflow-hidden max-w-[1350px] mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16">
        <p className="font-inter-tight leading-5 text-sm md:text-[11px] 2xl:text-base text-white mb-1 uppercase">
          ZAP CREDIT FARM
        </p>
        <h2 className="text-4xl md:text-[28px] 2xl:text-[38px] font-bold text-transparent font-radial">
          ZAP → Cryptos Credits
        </h2>
        <p className="font-inter-tight text-[10px] 2xl:text-[14px] text-white/70 leading-4 2xl:leading-6 max-w-2xl mx-auto mt-4">
          Convert ZAP into non-transferable Cryptos Credits at a fixed 100:1 ratio while permanently bootstrapping deep ZAP/ETH liquidity for the ecosystem.
        </p>
      </div>

      

      {/* How Credits Work */}
      <div className="grid md:grid-cols-2 gap-12 items-stretch mb-12">
        <Card>
          <h3 className="text-3xl md:text-[16px] 2xl:text-[26px] text-transparent font-radial font-medium mb-3">
            How Credits Work
          </h3>
          <div className="font-inter-tight text-white/80">
            <div className="rounded-lg border border-[#96f0484f] shadow-[0_10px_15px_3px_#96f0481a] p-4 mb-4">
              <p className="text-white font-semibold text-[15px] md:text-[10px] 2xl:text-[14px] mb-1">100 : 1 Conversion</p>
              <p className="text-[12px] md:text-[10px] 2xl:text-[13px] leading-4">Deposit 100 ZAP → receive 1 Credit. Credits are on-chain, non-transferable, and track your early contribution.</p>
            </div>
            <ul className="space-y-2">
              <li className="text-[12px] md:text-[10px] 2xl:text-[13px] leading-4">• Permanent liquidity: ZAP and ETH are added to the pool; LP stays locked for years.</li>
              <li className="text-[12px] md:text-[10px] 2xl:text-[13px] leading-4">• Transparent accounting: exact credits based on actual deposits.</li>
              <li className="text-[12px] md:text-[10px] 2xl:text-[13px] leading-4">• Future utility potential: access, governance, fee discounts, and more (not guaranteed).</li>
            </ul>
          </div>
        </Card>

        <Card>
          <h3 className="text-3xl md:text-[16px] 2xl:text-[26px] text-transparent font-radial font-medium mb-3">
            Deposit Methods
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 font-inter-tight">
            <div className="relative z-10 bg-[#101010] rounded-xl overflow-hidden border border-[#202020] p-3 2xl:p-4">
              <p className="text-white font-semibold text-[15px] md:text-[10px] 2xl:text-[14px] mb-1">ETH-Only (Recommended)</p>
              <ul className="space-y-1 text-white/70">
                <li className="text-[12px] md:text-[10px] 2xl:text-[11px] leading-4">One click: half swaps to ZAP</li>
                <li className="text-[12px] md:text-[10px] 2xl:text-[11px] leading-4">Adds liquidity, allocates credits</li>
                <li className="text-[12px] md:text-[10px] 2xl:text-[11px] leading-4">Refunds any unused tokens</li>
              </ul>
            </div>
            <div className="relative z-10 bg-[#101010] rounded-xl overflow-hidden border border-[#202020] p-3 2xl:p-4">
              <p className="text-white font-semibold text-[15px] md:text-[10px] 2xl:text-[14px] mb-1">Manual (Advanced)</p>
              <ul className="space-y-1 text-white/70">
                <li className="text-[12px] md:text-[10px] 2xl:text-[11px] leading-4">Provide ZAP + ETH yourself</li>
                <li className="text-[12px] md:text-[10px] 2xl:text-[11px] leading-4">Full control of ratios</li>
                <li className="text-[12px] md:text-[10px] 2xl:text-[11px] leading-4">Best for large deposits</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>

      {/* Advantages */}
      <div className="grid md:grid-cols-3 gap-4 mb-12 font-inter-tight">
        {[
          {
            title: "For ZAP Holders",
            points: [
              "Convert to Credits and support core liquidity",
              "Long-term alignment with Cryptos",
              "Potential early-access benefits",
            ],
          },
          {
            title: "For ETH Holders",
            points: [
              "One-step entry via ETH-only deposit",
              "Automated swaps and LP add",
              "Permanent commitment as early supporter",
            ],
          },
          {
            title: "For the Ecosystem",
            points: [
              "Deep, stable liquidity (no mercenary capital)",
              "Lower slippage and better price stability",
              "Foundation for growth on orderbook DEX",
            ],
          },
        ].map((item) => (
          <div key={item.title} className="relative z-10 bg-[#101010] rounded-xl overflow-hidden border border-[#202020] shadow-lg shadow-black/30 p-3 2xl:p-4">
            <p className="text-white font-semibold text-[15px] md:text-[10px] 2xl:text-[14px] mb-1">{item.title}</p>
            <ul className="space-y-1 text-white/70">
              {item.points.map((pt) => (
                <li key={pt} className="text-[11px] md:text-[10px] 2xl:text-[11px] leading-3 md:leading-4">{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Key Reminders */}
      <Card>
        <h3 className="text-3xl md:text-[16px] 2xl:text-[26px] text-transparent font-radial font-medium mb-3">
          Know Before You Deposit
        </h3>
        <ul className="font-inter-tight text-white/70 space-y-2">
          <li className="text-[12px] md:text-[10px] 2xl:text-[13px] leading-4">Permanent deposit: LP remains locked for years; no withdrawals.</li>
          <li className="text-[12px] md:text-[10px] 2xl:text-[13px] leading-4">Credits are non-transferable and track early contribution.</li>
          <li className="text-[12px] md:text-[10px] 2xl:text-[13px] leading-4">Smart contract uses reentrancy guards and slippage protections.</li>
        </ul>
      </Card>

      {/* Closing Video */}
      <div className="flex justify-center mt-12">
        <GlowCardLight classNameParent="w-fit" className="w-fit max-w-xs h-[220px]">
          <div className="video-item w-full h-full relative">
            <div className="earn-crypto-circel-shape" />
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover relative z-10"
            >
              <source src="/assets/videos/zap-video.mp4" type="video/mp4" />
            </video>
          </div>
        </GlowCardLight>
      </div>
    </section>
  );
}
