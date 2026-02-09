import { useState, useEffect } from 'react';
import { Users, MapPin, Zap } from 'lucide-react';

export default function CRM() {
  const [leads, setLeads] = useState<any[]>([]);
  useEffect(() => {
     fetch('/api/leads').then(res => res.json()).then(setLeads);
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto pt-10 bg-black min-h-screen text-white">
       <h1 className="text-4xl font-bold mb-8 flex items-center gap-3 uppercase tracking-tighter">
         <Users className="text-cyan-400 h-10 w-10"/> CRM <span className="text-cyan-400">INTELLIGENCE</span>
       </h1>
       <div className="grid md:grid-cols-2 gap-6">
          {leads.map(lead => (
             <div key={lead.id} className="glass p-8 rounded-2xl border-l-4 border-l-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] transition">
                <div className="flex justify-between items-start mb-4">
                   <h3 className="text-2xl font-bold uppercase">{lead.name}</h3>
                   <span className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded text-xs font-bold border border-cyan-500/20 uppercase">{lead.status}</span>
                </div>
                <div className="text-gray-400 flex items-center gap-2 mb-6 uppercase text-sm">
                   <MapPin size={16}/> {lead.city} • <span className="text-white font-bold">₹{lead.budget.toLocaleString()}</span>
                </div>
                <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition uppercase tracking-wider">
                   <Zap size={18}/> AUTO ASSIGN
                </button>
             </div>
          ))}
       </div>
    </div>
  )
}
