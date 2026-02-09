import { Link } from 'wouter';
import { Shield, Lock } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="glass sticky top-0 z-50 p-4 border-b border-white/10 mb-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold tracking-widest flex items-center gap-2 uppercase">
           <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"/>
           JOB <span className="text-cyan-400 brand">FARMS</span>
        </Link>
        <div className="flex gap-6 text-sm font-bold uppercase tracking-tight">
           <Link href="/jobs" className="hover:text-cyan-400 transition">JOBS</Link>
           <Link href="/crm" className="hover:text-cyan-400 transition">CRM</Link>
           <Link href="/hrm" className="hover:text-cyan-400 transition">HRM</Link>
           <Link href="/login" className="flex items-center gap-1 text-red-400 hover:text-red-300">
             <Lock size={14}/> LOGIN
           </Link>
        </div>
      </div>
    </nav>
  );
}
