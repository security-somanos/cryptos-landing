"use client";

import Image from "next/image";
import { GlowCardLight } from "./ui/GlowCardLight";
import { Card } from "./ui/Card";
import Button from "./ui/Button";

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-6 lg:px-24 overflow-hidden max-w-[1350px] mx-auto  md:px-[230px]!">
      {/* Section Header */}
      <div className="text-center mb-16">
        <p className="font-inter-tight leading-5  text-sm md:text-[11px] 2xl:text-base text-white mb-1 uppercase">
          SMARTER TOOLS FOR THE FUTURE OF FINANCE
        </p>
        <h2 className="text-4xl md:text-[28px] 2xl:text-[38px] font-bold text-transparent font-radial">
          Features Coming Soon
        </h2>
      </div>

      {/* Feature 1: The Future of DEX Infrastructure */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-24 md:mb-48">
        <div className="flex justify-center md:justify-start h-[220px]">
          <GlowCardLight className="w-full h-full">
            <div className="video-item w-full h-full relative">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover relative z-10"
              >
                <source src="/assets/videos/video-1.mp4" type="video/mp4" />
              </video>
              <div className="earn-crypto-circel-shape" />
            </div>
          </GlowCardLight>
        </div>
        <div className="h-auto">
          <Card className="h-auto">
            <h3 className="text-3xl md:text-[16px] 2xl:text-[31px] text-transparent font-radial font-medium mb-4">
              The Future of Decentralized Trading Infrastructure
            </h3>
            <p className="font-inter-tight text-[13px] md:text-[10px] text-white/70 leading-5 md:leading-4 mb-4">
              The Cryptos Blockchain is pioneering the world's first Central Limit Order Book (CLOB) DEX powered by NFT-based nodes. Each license transforms passive validation into active participation — aligning traders, node operators, and protocol growth in a self-sustaining ecosystem.
            </p>
          </Card>
        </div>
      </div>

      {/* Feature 2: One of the Fastest Chains */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-24 md:mb-38">
        <div className="order-2 md:order-1 h-auto">
          <Card className="h-auto">
            <h3 className="text-3xl md:text-[16px] 2xl:text-[31px] text-transparent font-radial font-medium mb-4">
              One of the Fastest Chains Out There
            </h3>
            <p className="font-inter-tight text-[13px] md:text-[10px] text-white/70 leading-5 md:leading-4">
              Built for speed and efficiency, the Cryptos Blockchain delivers lightning-fast transaction processing, ensuring your trades execute with minimal latency. Experience decentralized trading at the speed you need, without compromising on security or decentralization.
            </p>
          </Card>
        </div>
        <div className="order-1 md:order-2 flex justify-center md:justify-end h-[180px] 2xl:h-[220px]">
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

      

      {/* Coming Soon CTA */}
      <div className="text-center mt-20 mb-8">
        <Button
          href="#contact"
          variant="glow"
          className="inline-block px-6 py-2! rounded-lg font-semibold font-inter-tight text-xs"
        >
          Coming Soon
        </Button>
        <p className="font-inter-tight text-xs text-white/70 max-w-2xl mx-auto mt-6">
          Join the waitlist to be among the first to experience the future of decentralized trading.
        </p>
      </div>

      {/* Audited Section */}
      <div className="mt-32 hidden">
        <div className="flex flex-row items-center justify-center gap-[100px]">
          <div className="w-full md:w-1/2">
            <div className="text-start mb-12">
              <p className="font-inter-tight leading-5 text-sm md:text-base text-white mb-4 uppercase">
                ENGINEERING FOR SECURITY AND TRUST
              </p>
              <h2 className="text-4xl md:text-[42px] font-medium text-transparent font-radial">
                Smart Contracts Audited by Leading Firms
              </h2>
              <p className="text-md font-thin text-white/70 mt-6 max-w-3xl mx-auto">
                All protocols are independently audited by top security experts to ensure reliability, minimize risks,
                and safeguard your assets.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
              <div className="">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-[32px] min-w-[32px] h-[32px] rounded-full bg-[#96f048] flex items-center justify-center">
                    <svg className="w-[15px] h-[15px] text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                    </svg>
                  </div>
                  <h3 className="text-xl leading-6 font-bold text-white">Non-Custodial Design</h3>
                </div>
                <p className="text-white/70">
                  You Remain In Control. Your funds stay in your wallet, always under your control.
                </p>
              </div>

              <div className="">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-[32px] min-w-[32px] h-[32px] rounded-full bg-[#96f048] flex items-center justify-center">
                    <svg className="w-[15px] h-[15px] text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    </svg>
                  </div>
                  <h3 className="text-xl leading-6 font-bold text-white">Open-Source for Full Transparency</h3>
                </div>
                <p className="text-white/70">
                  Our code is public, so anyone can review and trust it.
                </p>
              </div>
            </div>
           </div>
           <div className="relative w-full md:w-1/2">
             <div className="relative" style={{ overflow: 'visible' }}>
               <Image
                 src="/assets/images/charts.png"
                 alt="Charts"
                 width={600}
                 height={400}
                 className="w-full h-auto"
               />
               <div className="earn-crypto-circel-shape" />
             </div>
           </div>
         </div>
      </div>
    </section>
  );
}

