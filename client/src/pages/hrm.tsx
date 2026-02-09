import { useState, useEffect } from 'react';
import { Briefcase, ShieldCheck, Star } from 'lucide-react';

export default function HRM() {
  const [workers, setWorkers] = useState<any[]>([]);
  useEffect(() => {
     fetch('/api/workers').then(res => res.json()).then(setWorkers);
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto pt-10 bg-black min-h-screen text-white">
       <h1 className="text-4xl font-bold mb-8 flex items-center gap-3 uppercase tracking-tighter">
         <Briefcase className="text-purple-400 h-10 w-10"/> HRM <span className="text-purple-400">WORKFORCE</span>
       </h1>
       <div className="grid md:grid-cols-2 gap-6">
          {workers.map(w => (
             <div key={w.id} className="glass p-8 rounded-2xl border-l-4 border-l-purple-400 hover:shadow-[0_0_30px_rgba(192,132,252,0.1)] transition">
                <div className="flex justify-between items-start mb-4">
                   <div>
                      <h3 className="text-2xl font-bold uppercase">{w.name}</h3>
                      <p className="text-purple-300 text-sm uppercase font-semibold">{w.role}</p>
                   </div>
                   <div className="bg-green-500/10 text-green-400 px-3 py-1 rounded text-xs font-bold border border-green-500/20 flex items-center gap-1 uppercase">
                      <ShieldCheck size={14}/> {w.status}
                   </div>
                </div>
                <div className="flex items-center gap-1 text-yellow-400 text-sm mt-2 uppercase font-bold">
                   <Star size={14} fill="currentColor"/> {w.rating} Rating
                </div>
             </div>
          ))}
       </div>
    </div>
  )
}
