"use client";

import Image from "next/image";
import { GlowCardLight } from "./ui/GlowCardLight";

export default function NodeEarningsSection() {
  return (
    <section id="own-a-node" className="pb-8 px-6 md:px-12 lg:px-24 relative overflow-hidden">
      <div className="max-w-2xl mx-auto">
        {/* NFT Image - Centered at top */}
        <div className="w-full mb-12 flex justify-center">
          <div className="w-full py-1">
            <GlowCardLight className="w-full">
              <div className="relative w-full max-w-sm 2xl:max-w-sm mx-auto">
                <Image
                  src="/assets/images/nft.png"
                  alt="NFT Node License"
                  width={600}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
            </GlowCardLight>
          </div>
        </div>

        {/* Centered Header */}
        <div className="text-center mb-16">
          <p className="font-inter-tight leading-5 text-sm md:text-[11px] 2xl:text-base text-white mb-1 uppercase">
            TEAM NODES
          </p>
          <h2 className="text-4xl md:text-[28px] 2xl:text-[38px] font-bold text-transparent font-radial mb-4">
            Own a Node. Earn from Activity. Join the Network.
          </h2>
          <p className="font-inter-tight text-[13px] md:text-[10px] 2xl:text-[14px] text-white/70 leading-5 md:leading-4 2xl:leading-6 max-w-2xl mx-auto">
            You earn commissions for each trader assigned to your team. Nodes power the
            exchange and share protocol fees based on trader activity routed through
            their team.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            {
              title: "Assign Traders",
              desc: "Grow your team and route their trades to your node.",
            },
            {
              title: "Earn Commissions",
              desc: "Receive performance-based fees on each trade executed.",
            },
            {
              title: "License as NFT",
              desc: "Own, trade or transfer your operating rights on-chain.",
            },
            {
              title: "Governance Ready",
              desc: "Vote on upgrades that impact rewards and performance.",
            },
          ].map((item) => (
            <div key={item.title} className="relative z-10 bg-[#101010] backdrop-blur-sm rounded-xl overflow-hidden border border-[#202020] shadow-lg shadow-black/30 p-3 2xl:p-4">
              <h3 className="text-white font-semibold mb-1 text-[15px] md:text-[10px] 2xl:text-[14px]">{item.title}</h3>
              <p className="text-white/70 text-[13px] md:text-[10px] 2xl:text-[11px] leading-5 md:leading-4">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Commission Flow Card */}
        <div className="mb-8">
          <div className="relative z-10 bg-[#101010] backdrop-blur-sm rounded-2xl overflow-hidden border border-[#202020] transition-all duration-300 shadow-lg shadow-black/30 h-auto flex flex-col">
            <div className="flex-1 h-full w-full p-6 md:p-8">
              <div className="mb-6">
                <p className="text-white/80 font-inter-tight text-[10px] 2xl:text-[13px]">Commission Flow</p>
                <h4 className="text-white text-3xl md:text-[16px] 2xl:text-[26px] font-semibold font-inter-tight">Trader → Fee → Node Commission</h4>
              </div>

              <div className="space-y-4">
                <Step label="Trader executes order" value="Market or limit"/>
                <Step label="Protocol fee collected" value="e.g. 0.10%" />
                <Step label="Node commission" value="Shared with team node" highlight />
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                <Stat label="Assigned traders" value="1,248" />
                <Stat label="24h volume" value="$3.2M" />
                <Stat label="Avg. commission" value="0.10%" />
              </div>
            </div>
          </div>
        </div>

        {/* 5,000 Licenses Card */}
        <div>
          <div className="relative z-10 bg-[#101010] backdrop-blur-sm rounded-2xl overflow-hidden border border-[#202020] transition-all duration-300 shadow-lg shadow-black/30 h-full flex flex-col">
            <div className="flex-1 h-full w-full p-6 md:p-8">
              <h3 className="text-4xl md:text-[16px] 2xl:text-[26px] text-transparent font-radial font-medium mb-4 text-center md:text-left">
                Only 5,000 Licenses — Ever.
              </h3>
              <div className="grid md:grid-cols-2 gap-4 font-inter-tight text-[12px] md:text-[10px] 2xl:text-[13px] leading-4 text-white/70 text-center md:text-left">
                <div><p className="font-semibold text-white mb-1">Fixed Supply Forever</p><p>No more licenses will ever be created.</p></div>
                <div><p className="font-semibold text-white mb-1">Sustainable Decentralization</p><p>Enough nodes for resilience, not dilution.</p></div>
                <div><p className="font-semibold text-white mb-1">Premium Value</p><p>Scarcity fuels secondary-market demand.</p></div>
                <div><p className="font-semibold text-white mb-1">Meaningful Rewards</p><p>Limited nodes, higher reward concentration.</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
      <div className={`flex items-center justify-between rounded-lg px-4 py-3 border ${highlight ? "border-[#96f0484f] shadow-[0_10px_15px_3px_#96f0481a]" : "border-white/10 bg-white/5"}`}>
        <span className="text-white/80 text-[13px] md:text-[10px] 2xl:text-[13px] leading-4">{label}</span>
      <span className={`font-semibold text-[13px] md:text-[10px] 2xl:text-[13px] ${highlight ? "text-[#96f048]" : "text-white"}`}>{value}</span>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-black/30 border border-white/10 p-3 2xl:p-4">
      <div className="text-white text-[13px] md:text-[10px] 2xl:text-[13px] font-semibold">{value}</div>
      <div className="text-white/60 text-[12px] md:text-[10px] 2xl:text-[13px] mt-1">{label}</div>
    </div>
  );
}


