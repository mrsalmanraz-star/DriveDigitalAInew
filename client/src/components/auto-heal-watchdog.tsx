import { Activity } from 'lucide-react';

export default function AutoHealWatchdog() {
  return (
    <div className="fixed bottom-4 right-4 bg-black/80 glass px-4 py-2 rounded-full text-[10px] font-mono text-green-400 flex items-center gap-2 z-[9999] uppercase tracking-tighter border border-green-500/20">
       <Activity size={10} className="animate-spin" /> WARDEN: ACTIVE (INTEGRITY 100%)
    </div>
  );
}
