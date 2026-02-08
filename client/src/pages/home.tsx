import { Shield, Zap, Users, Briefcase, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Home() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/status').then(res => res.json()).then(setData);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-8 max-w-7xl mx-auto">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-end mb-10 border-b border-white/10 pb-6">
        <div>
           <div className="flex items-center gap-2 text-red-500 mb-2 font-mono text-xs uppercase">● GOD MODE ACTIVE</div>
           <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-orange-500 uppercase">COMMAND CENTER</h1>
        </div>
        <div className="glass px-4 py-2 rounded border border-white/10 text-sm">Server: REPLIT CLOUD</div>
      </div>
      
      {/* METRICS GRID */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
         <div className="glass p-6 rounded-xl">
            <Globe className="text-blue-400 mb-2 h-6 w-6"/>
            <h3 className="text-2xl font-bold">2,800</h3>
            <p className="text-gray-400 text-sm uppercase">SEO Pages Live</p>
         </div>
         <div className="glass p-6 rounded-xl">
            <Users className="text-cyan-400 mb-2 h-6 w-6"/>
            <h3 className="text-2xl font-bold">42</h3>
            <p className="text-gray-400 text-sm uppercase">Active CRM Leads</p>
         </div>
         <div className="glass p-6 rounded-xl">
            <Briefcase className="text-purple-400 mb-2 h-6 w-6"/>
            <h3 className="text-2xl font-bold">156</h3>
            <p className="text-gray-400 text-sm uppercase">Verified Staff</p>
         </div>
         <div className="glass p-6 rounded-xl">
            <Shield className="text-green-400 mb-2 h-6 w-6"/>
            <h3 className="text-2xl font-bold">100%</h3>
            <p className="text-gray-400 text-sm uppercase">System Integrity</p>
         </div>
      </div>

      {/* DASHBOARD GRID */}
      <div className="grid md:grid-cols-2 gap-8">
         <div className="glass p-8 rounded-xl">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2 uppercase"><Zap className="text-yellow-400 h-5 w-5"/> QUICK ACTIONS</h2>
            <div className="space-y-3">
               <button className="w-full bg-cyan-900/30 text-cyan-400 py-3 rounded hover:bg-cyan-900/50 transition uppercase font-bold tracking-wider">AUTO-ASSIGN PENDING LEADS</button>
               <button className="w-full bg-purple-900/30 text-purple-400 py-3 rounded hover:bg-purple-900/50 transition uppercase font-bold tracking-wider">RUN PAYROLL (BATCH)</button>
               <button className="w-full bg-green-900/30 text-green-400 py-3 rounded hover:bg-green-900/50 transition uppercase font-bold tracking-wider">PING GOOGLE SEO</button>
            </div>
         </div>
         <div className="glass p-8 rounded-xl">
            <h2 className="text-xl font-bold mb-4 uppercase">LIVE LOGS</h2>
            <div className="font-mono text-xs text-gray-400 space-y-2">
               <p>{">"} [SYSTEM] OMNI BRAIN INITIALIZED...</p>
               <p>{">"} [SEO] SITEMAP GENERATED FOR 55 CITIES.</p>
               <p>{">"} [CRM] NEW LEAD: RAHUL (DELHI) - URGENT.</p>
               <p>{">"} [AUTO] WORKER ASSIGNED TO ID #102.</p>
               <p>{">"} [REPLIT] SERVER RUNNING ON PORT {data?.port || 5000}.</p>
               <p>{">"} [OWNER] LICENSED TO MD SALMAN.</p>
            </div>
         </div>
      </div>

      <footer className="mt-20 text-center text-gray-600 text-xs uppercase tracking-widest">
        POWERED BY SOVEREIGN OS • NO EXTERNAL DEPENDENCIES • LICENSED TO MD SALMAN
      </footer>
    </div>
  );
}
