import { Globe, Users, Briefcase, Zap, Server } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/status').then(res => res.json()).then(setData);
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto pt-10 bg-black min-h-screen text-white">
      <div className="flex justify-between items-end mb-12">
         <div>
            <div className="text-red-500 font-mono text-xs mb-2 tracking-[0.2em] uppercase">● GOD MODE ACTIVE</div>
            <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-orange-600 uppercase tracking-tighter">
               COMMAND CENTER
            </h1>
         </div>
         <div className="glass px-4 py-2 rounded text-xs font-mono text-gray-400 uppercase">
            HOST: REPLIT CLOUD | STATUS: SOVEREIGN
         </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-12">
         <StatCard icon={<Globe className="text-blue-400 h-6 w-6"/>} val="2,800" label="SEO Pages Live" />
         <StatCard icon={<Users className="text-cyan-400 h-6 w-6"/>} val="42" label="Active Leads" />
         <StatCard icon={<Briefcase className="text-purple-400 h-6 w-6"/>} val="156" label="Verified Staff" />
         <StatCard icon={<Zap className="text-yellow-400 h-6 w-6"/>} val="₹12.4L" label="Monthly Revenue" />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
         <div className="glass p-8 rounded-2xl">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 uppercase"><Server className="text-green-400 h-5 w-5" /> SYSTEM LOGS</h2>
            <div className="font-mono text-xs text-gray-400 space-y-3 uppercase tracking-tight">
               <p>{">"} [SYSTEM] OMNI BRAIN INITIALIZED...</p>
               <p>{">"} [SEO] SITEMAP GENERATED FOR 55 CITIES.</p>
               <p>{">"} [CRM] NEW LEAD: RAHUL (DELHI) - URGENT.</p>
               <p>{">"} [AUTO] WORKER ASSIGNED TO ID #102.</p>
               <p>{">"} [WARDEN] NO THREATS DETECTED.</p>
            </div>
         </div>
         <div className="glass p-8 rounded-2xl flex flex-col justify-center gap-4">
            <h2 className="text-xl font-bold mb-2 uppercase">QUICK MODULES</h2>
            <button className="bg-cyan-900/20 border border-cyan-500/30 p-4 rounded-xl text-cyan-400 hover:bg-cyan-900/40 transition text-center font-bold uppercase tracking-widest">OPEN CRM</button>
            <button className="bg-purple-900/20 border border-purple-500/30 p-4 rounded-xl text-purple-400 hover:bg-purple-900/40 transition text-center font-bold uppercase tracking-widest">OPEN HRM</button>
         </div>
      </div>
    </div>
  );
}

function StatCard({icon, val, label}: {icon: any, val: string, label: string}) {
   return (
      <div className="glass p-6 rounded-xl hover:bg-white/5 transition border border-white/5">
         <div className="mb-3">{icon}</div>
         <div className="text-3xl font-bold tracking-tighter">{val}</div>
         <div className="text-gray-500 text-xs uppercase font-semibold">{label}</div>
      </div>
   )
}
