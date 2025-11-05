import Image from "next/image";
import Button from "./ui/Button";
import StaticCircleShape from "./StaticCircleShape";
import ParticleBackground from "./ParticleBackground";

export default function ContactFormSection() {
  return (
    <section id="waitlist" className="pb-20 px-6 md:px-12 lg:px-[200px] relative overflow-hidden">

      <div className="contact-form-container px-12! lg:p-[75px] relative overflow-hidden">
        {/* Particle Background */}
        <ParticleBackground color="#96f048" particleCount={1250} />
        
        {/* Static Circle Shape */}
        <StaticCircleShape />
        
        {/* Content */}
        <div className="relative z-10 text-left max-w-[460px]">
          {/* Logo */}
          <Image
            src="/assets/images/cryptos-logo.svg"
            alt="CRYPTOS Logo"
            width={180}
            height={24}
            className="mb-6 mx-auto md:mx-0"
          />
          
          {/* Slogan */}
          <h2 className="font-inter-tight text-[35px] text-center md:text-left leading-10 md:leading-12 lg:leading-14 font-semibold text-white mb-4 lg:mb-0">
            Be part of the revolution
          </h2>
          
          <p className="font-inter-tight text-[18px] text-center md:text-left font-light leading-5 text-[#f0f0f0] mb-12">
            We're building an exchange for the future open, borderless, and unstoppable.
          </p>
          
          {/* Email Input */}
          <div className="flex flex-col sm:flex-row gap-0">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-1 bg-white/10 backdrop-blur-sm border border-[#96f0484f] text-white placeholder:text-white/60 focus:outline-none transition-colors rounded-lg rounded-b-none md:rounded-b-lg md:rounded-l-lg md:rounded-r-none!"
            />
            <Button
              variant="glow"
              className="rounded-lg rounded-t-none! py-1 md:rounded-t-lg! md:rounded-l-none!"
            >
              Join the waitlist
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

