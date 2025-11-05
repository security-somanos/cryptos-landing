"use client";

import { useEffect } from "react";

export default function CoinCarousel() {
  useEffect(() => {
    // Load CoinGecko marquee script once
    const id = "coingecko-marquee-script";
    if (!document.getElementById(id)) {
      const script = document.createElement("script");
      script.id = id;
      script.src = "https://widgets.coingecko.com/gecko-coin-price-marquee-widget.js";
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  const GeckoMarquee: any = "gecko-coin-price-marquee-widget";

  return (
    <section className="w-full">
      <GeckoMarquee
        locale="en"
        dark-mode="true"
        transparent-background="true"
        outlined="true"
        coin-ids="bitcoin,ethereum,solana,tron,zap,cardano,stellar"
        initial-currency="usd"
      />
    </section>
  );
}

