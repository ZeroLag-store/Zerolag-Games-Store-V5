import { motion } from 'motion/react';
import { useAuth } from '../App';

interface LogoProps {
  className?: string;
  config?: any;
}

export default function Logo({ className = "" }: LogoProps) {
  const { storeSettings } = useAuth();
  
  const logoUrl = storeSettings?.logoUrl;
  const storeName = storeSettings?.storeName || "ZEROLAG GAMES";

  if (logoUrl) {
    return (
      <div className={`flex items-center gap-2 sm:gap-3 ${className}`}>
        <img 
          src={logoUrl} 
          alt="Store Logo" 
          className="h-8 sm:h-10 w-auto max-w-[80px] sm:max-w-[120px] object-contain brightness-110 contrast-110 drop-shadow-[0_0_8px_rgba(0,240,255,0.3)]" 
          referrerPolicy="no-referrer"
        />
        <div className="flex flex-col leading-none">
          <span className="text-xs sm:text-base font-black tracking-tighter uppercase text-white group-hover:text-[#00F0FF] transition-colors">
            {storeName}
          </span>
          <span className="text-[7px] sm:text-[9px] font-black tracking-[0.15em] uppercase text-gray-450">
            GAMES STORE
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 sm:gap-3 ${className}`}>
      <motion.div 
        whileHover={{ rotate: 0, scale: 1.1 }}
        className="relative w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center p-[1.5px] sm:p-[2px] overflow-hidden rounded-xl bg-white/5 border border-white/10 group shrink-0"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/25 to-[#6C5CE7]/25 blur-sm opacity-50 group-hover:opacity-100 transition-opacity"></div>
        
        {/* Main Icon Box */}
        <div className="relative w-full h-full bg-[#151619] rounded-[8px] sm:rounded-[10px] flex items-center justify-center border border-white/10 shadow-inner">
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-[#00F0FF] to-[#6C5CE7] font-black text-sm sm:text-xl tracking-tighter drop-shadow-[0_0_5px_rgba(0,240,255,0.5)]">
            ZL
          </span>
        </div>
      </motion.div>
      
      <div className="flex flex-col leading-none">
        <span className="text-xs sm:text-xl font-black tracking-tighter uppercase text-white group-hover:text-[#00F0FF] transition-colors drop-shadow-[0_0_10px_rgba(0,240,255,0.2)]">
          {storeName}
        </span>
        <span className="text-[7px] sm:text-[10px] font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase text-gray-450">
          GAMES STORE
        </span>
      </div>
    </div>
  );
}
