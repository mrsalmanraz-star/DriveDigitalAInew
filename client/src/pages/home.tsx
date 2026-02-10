import { motion } from "framer-motion";
import { Globe, ShieldCheck, Zap, Users, Briefcase } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen pt-32 px-6 text-center grid-bg flex flex-col items-center">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-20 h-20 bg-neon-blue/20 rounded-full flex items-center justify-center mb-8 animate-pulse shadow-[0_0_50px_rgba(0,243,255,0.2)]"
      >
        <Globe size={40} className="text-neon-blue"/>
      </motion.div>
      
      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-7xl font-bold mb-6 text-white tracking-tighter"
      >
        JOB FARMS <span className="text-neon-blue neon-text">TITANIUM OS</span>
      </motion.h1>
      
      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-xl text-gray-400 mb-10 max-w-2xl font-light tracking-wide"
      >
        The World's Most Advanced Autonomous Hiring Engine. <br/>
        <span className="text-xs font-mono text-neon-blue/60 uppercase tracking-[0.5em]">Licensed to MD SALMAN</span>
      </motion.p>
      
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex justify-center gap-6"
      >
        <Link href="/dashboard" className="bg-neon-blue text-black px-10 py-4 rounded-full font-bold hover:scale-105 transition shadow-[0_0_30px_#00f3ff] uppercase tracking-widest text-sm">
          Access Command Center
        </Link>
        <Link href="/hire/delhi/maid" className="glass px-10 py-4 rounded-full font-bold hover:bg-white/10 transition uppercase tracking-widest text-sm border border-white/10">
          Find Workers
        </Link>
      </motion.div>

      <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl w-full">
        <Feature icon={ShieldCheck} title="Verified" desc="100% Police Verified & Trained Staff" />
        <Feature icon={Zap} title="Instant" desc="Replacement within 60 minutes via Auto-Assign" />
        <Feature icon={Users} title="Global" desc="Serving 50+ Cities with Programmatic SEO" />
      </div>

      <footer className="mt-40 mb-10 text-[10px] font-mono text-gray-600 uppercase tracking-[0.4em]">
        © 2026 Job Farms • Sovereign Monolith • MD SALMAN PRIVILEGED ACCESS
      </footer>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }: any) {
  return (
    <div className="flex flex-col items-center group">
      <div className="p-4 rounded-2xl bg-white/5 mb-4 group-hover:bg-neon-blue/10 transition-colors border border-white/5">
        <Icon className="text-neon-blue" size={24} />
      </div>
      <h3 className="text-white font-bold mb-2 uppercase tracking-tighter">{title}</h3>
      <p className="text-xs text-gray-500 font-light">{desc}</p>
    </div>
  );
}
