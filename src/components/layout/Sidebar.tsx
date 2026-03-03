import React from 'react';
import { 
  ShieldAlert, 
  BarChart3, 
  Calendar, 
  History, 
  SearchCode, 
  Users, 
  Settings, 
  UserCircle, 
  LogOut,
  Gauge,
  Accessibility,
  FileText
} from 'lucide-react';
import { ViewType, UserRole } from '../../types';

interface SidebarProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  userRole: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, userRole }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'scheduling', label: 'Scheduling', icon: Calendar },
    { id: 'regression', label: 'Regression', icon: History },
    { id: 'discovery', label: 'URL Discovery', icon: SearchCode },
    { id: 'accessibility', label: 'Accessibility', icon: Accessibility },
    { id: 'security', label: 'Security', icon: ShieldAlert },
    { id: 'performance', label: 'Performance', icon: Gauge },
    { id: 'reporting', label: 'Reporting', icon: FileText },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 flex flex-col shrink-0 no-print">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-slate-900">
          <ShieldAlert size={20} />
        </div>
        <h1 className="text-lg font-bold text-white tracking-tight">AIPCQG</h1>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id as ViewType)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
              activeView === item.id 
                ? 'bg-white text-slate-900 shadow-lg' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300">
              <UserCircle size={20} />
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-white truncate">{userRole}</p>
              <p className="text-[10px] text-slate-500 truncate">276ashokkumar@gmail.com</p>
            </div>
          </div>
          <button className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-700 text-slate-300 text-[10px] font-bold hover:bg-slate-600 transition-colors">
            <LogOut size={12} /> Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
};
