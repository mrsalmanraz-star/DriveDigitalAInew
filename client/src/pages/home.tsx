import { useState, useEffect } from 'react';

export default function Home() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/status').then(res => res.json()).then(setData);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center p-10 bg-black text-white">
      {/* BRANDING - 100% WHITE LABEL */}
      <nav className="w-full flex justify-between items-center mb-20">
        <h1 className="text-3xl font-bold tracking-widest uppercase">JOB FARMS <span className="brand">ENTERPRISE</span></h1>
        <div className="text-xs text-gray-500">LICENSED TO: MD SALMAN</div>
      </nav>

      <div className="glass p-10 rounded-2xl text-center max-w-2xl w-full">
        <h2 className="text-5xl font-bold mb-6">RESTRICTIONS <span className="text-red-500 line-through">ACTIVE</span> <span className="text-green-500">REMOVED</span></h2>
        <p className="text-xl text-gray-400 mb-8">System is running in 100% Autonomous White Label Mode.</p>
        
        <div className="grid grid-cols-2 gap-4 text-left">
          <div className="p-4 bg-white/5 rounded border border-white/10">
            <h3 className="text-gray-400 text-sm uppercase">SERVER STATUS</h3>
            <p className="text-2xl text-green-400 font-mono">{data ? data.status : 'CONNECTING...'}</p>
          </div>
          <div className="p-4 bg-white/5 rounded border border-white/10">
            <h3 className="text-gray-400 text-sm uppercase">SEO ENGINE</h3>
            <p className="text-2xl text-green-400 font-mono">UNLIMITED</p>
          </div>
        </div>

        <button className="mt-10 bg-[#00f3ff] text-black font-bold py-4 px-10 rounded-full hover:scale-105 transition shadow-[0_0_30px_#00f3ff] uppercase">
          ENTER GOD MODE DASHBOARD
        </button>
      </div>
      
      <footer className="mt-20 text-gray-600 text-sm uppercase tracking-tighter">
        POWERED BY SOVEREIGN OS • NO EXTERNAL DEPENDENCIES
      </footer>
    </div>
  );
}
