import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppStore } from '@/store';
import { 
  LayoutDashboard, 
  Building2, 
  Compass, 
  CheckSquare, 
  FolderOpen, 
  Briefcase, 
  LineChart,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Company Profile', path: '/profile', icon: Building2 },
  { name: 'Funding Navigator', path: '/navigator', icon: Compass },
  { name: 'Readiness Engine', path: '/readiness', icon: CheckSquare },
  { name: 'Data Room', path: '/dataroom', icon: FolderOpen },
  { name: 'Deal Pipeline', path: '/deals', icon: Briefcase },
  { name: 'KPIs & Obligations', path: '/kpis', icon: LineChart },
];

export function Sidebar() {
  const location = useLocation();
  const { currentUser, currentCompanyId, companies } = useAppStore();
  
  const currentCompany = companies.find(c => c.id === currentCompanyId);

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-slate-950 text-slate-300">
      <div className="flex h-16 items-center px-6 border-b border-slate-800">
        <div className="flex items-center gap-2 font-bold text-white text-lg tracking-tight">
          <div className="w-8 h-8 bg-emerald-500 rounded-md flex items-center justify-center text-white">
            <Briefcase size={20} />
          </div>
          CorpFinance OS
        </div>
      </div>
      
      <div className="p-4 border-b border-slate-800">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Current Context</div>
        <div className="font-medium text-white truncate">{currentCompany?.name || 'No Company Selected'}</div>
        <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          {currentUser?.role}
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive 
                  ? "bg-slate-800 text-white" 
                  : "hover:bg-slate-800/50 hover:text-white"
              )}
            >
              <item.icon size={18} className={isActive ? "text-emerald-400" : "text-slate-400"} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2 text-sm">
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-emerald-400 font-bold">
            {currentUser?.name.charAt(0)}
          </div>
          <div className="flex-1 truncate">
            <div className="font-medium text-white truncate">{currentUser?.name}</div>
            <div className="text-xs text-slate-500 truncate">{currentUser?.email}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
