import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`relative z-10 bg-[#101010] bg-gradient-to-br from-white/5 to-white/2 backdrop-blur-sm rounded-2xl overflow-hidden border border-[#202020] transition-all duration-300 shadow-lg shadow-black/30 h-full flex flex-col ${className}`}>
      <div className="flex-1 h-full w-full p-6 md:p-8">
        {children}
      </div>
    </div>
  );
}

