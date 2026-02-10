import { Link, useLocation } from "wouter";
import { ShieldCheck, LayoutDashboard, Users, UserCheck, Globe } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();

  const navItems = [
    { href: "/dashboard", label: "COMMAND CENTER", icon: LayoutDashboard },
    { href: "/crm", label: "CRM", icon: Users },
    { href: "/hrm", label: "HRM", icon: UserCheck },
  ];

  return (
    <nav className="fixed w-full z-50 px-6 py-4 flex justify-between items-center border-b border-white/10 glass">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse group-hover:shadow-[0_0_10px_#00f3ff] transition-all" />
        <span className="text-xl font-bold tracking-widest uppercase">JOB<span className="text-neon-blue neon-text">FARMS</span></span>
      </Link>
      
      <div className="flex gap-6 items-center">
        {navItems.map((item) => (
          <Link 
            key={item.href} 
            href={item.href} 
            className={`flex items-center gap-2 text-[10px] font-mono tracking-tighter transition-all hover:text-neon-blue ${
              location === item.href ? "text-neon-blue" : "text-gray-400"
            }`}
          >
            <item.icon size={14} />
            {item.label}
          </Link>
        ))}
        <div className="flex items-center gap-2 text-[10px] font-mono text-green-500 border border-green-500/30 px-2 py-0.5 rounded bg-green-500/5">
          <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
          SYSTEM ONLINE
        </div>
      </div>
    </nav>
  );
}
