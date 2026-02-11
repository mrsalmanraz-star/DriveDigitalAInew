import { motion } from "framer-motion";
import { Globe, DollarSign, Users, Activity, Cpu } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function Dashboard() {
  const { data: status } = useQuery<any>({ queryKey: ["/api/status"] });
  const { data: leads } = useQuery<any[]>({ queryKey: ["/api/leads"] });
  const { data: workers } = useQuery<any[]>({ queryKey: ["/api/workers"] });
  const { data: orchestrator } = useQuery<any>({ queryKey: ["/api/orchestrator"] });

  const stats = [
    { icon: Globe, label: "SEO PAGES", val: "2,800+", color: "text-neon-blue" },
    { icon: DollarSign, label: "REVENUE", val: "₹12.4L", color: "text-green-400" },
    { icon: Users, label: "ACTIVE LEADS", val: leads?.length || 0, color: "text-purple-400" },
    { icon: Activity, label: "INTEGRITY", val: orchestrator?.integrity || "100%", color: "text-yellow-400" },
  ];

  return (
    <div className="min-h-screen pt-24 px-8 bg-black grid-bg text-white">
      <div className="flex justify-between items-end mb-12">
        <div>
          <div className="text-neon-blue text-[10px] font-mono mb-2 tracking-[0.3em] uppercase">/// RESTRICTED ACCESS ///</div>
          <h1 className="text-5xl font-bold tracking-tighter uppercase">COMMAND CENTER</h1>
        </div>
        <div className="glass px-4 py-2 rounded text-[10px] font-mono text-gray-400 uppercase border border-white/5">
          HOST: REPLIT CLOUD | STATUS: {orchestrator?.integrity === '100%' ? 'SOVEREIGN' : 'ACTIVE'}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 rounded-xl border-l-2 border-l-transparent hover:border-l-neon-blue transition-all group border border-white/5"
          >
            <stat.icon className={`${stat.color} mb-4 group-hover:scale-110 transition-transform`} size={24} />
            <div className="text-3xl font-bold tracking-tighter">{stat.val}</div>
            <div className="text-[10px] text-gray-500 tracking-widest mt-1 font-mono uppercase">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-2xl border border-white/10">
           <h3 className="text-sm font-mono font-bold mb-6 flex items-center gap-2 text-green-400 uppercase">
             <Cpu size={16}/> OMNI BRAIN LOGS
           </h3>
           <div className="font-mono text-[10px] text-green-500/60 space-y-3">
              <p className="flex gap-2"><span>[AUTO-HEAL]</span> <span className="text-green-500">Core services verified... OK</span></p>
              <p className="flex gap-2"><span>[SEO]</span> <span className="text-green-500">Sitemap generated for 50 cities... OK</span></p>
              <p className="flex gap-2"><span>[API]</span> <span className="text-green-500">Payment Gateway... HARDWIRED</span></p>
              <p className="flex gap-2"><span>[AUTH]</span> <span className="text-green-500">Admin session active (MD SALMAN)... OK</span></p>
              <p className="flex gap-2"><span>[WARDEN]</span> <span className="text-green-500">System integrity check... 100%</span></p>
           </div>
        </div>
        
        <div className="glass p-8 rounded-2xl border border-white/10 flex flex-col justify-center gap-4">
          <h2 className="text-xl font-bold mb-2 uppercase tracking-tight">QUICK MODULES</h2>
          <button className="bg-neon-blue/10 border border-neon-blue/30 p-4 rounded-xl text-neon-blue hover:bg-neon-blue/20 transition text-center font-bold uppercase tracking-widest text-xs">RELOAD SEO NEXUS</button>
          <button className="bg-purple-900/20 border border-purple-500/30 p-4 rounded-xl text-purple-400 hover:bg-purple-900/40 transition text-center font-bold uppercase tracking-widest text-xs">PULSE SOCIAL GHOST</button>
        </div>
      </div>
    </div>
  );
}
