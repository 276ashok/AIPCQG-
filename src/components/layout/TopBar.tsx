import React from 'react';
import { Building2, Globe, Server, UserCircle, ShieldAlert, Bell } from 'lucide-react';
import { UserRole, OperationalMode } from '../../types';

interface TopBarProps {
  selectedClient: string;
  setSelectedClient: (val: string) => void;
  selectedWebsite: string;
  setSelectedWebsite: (val: string) => void;
  selectedEnv: string;
  setSelectedEnv: (val: string) => void;
  opMode: OperationalMode;
  setOpMode: (val: OperationalMode) => void;
  userRole: UserRole;
  setUserRole: (val: UserRole) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  selectedClient,
  setSelectedClient,
  selectedWebsite,
  setSelectedWebsite,
  selectedEnv,
  setSelectedEnv,
  opMode,
  setOpMode,
  userRole,
  setUserRole
}) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 no-print">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Building2 size={14} className="text-slate-400" />
          <select 
            value={selectedClient}
            onChange={(e) => setSelectedClient(e.target.value)}
            className="text-xs font-bold text-slate-900 bg-transparent border-none p-0 focus:ring-0 cursor-pointer"
          >
            <option>Acme Corp</option>
            <option>GlobalTech</option>
            <option>Vanguard Inc</option>
          </select>
        </div>
        <div className="h-4 w-px bg-slate-200"></div>
        <div className="flex items-center gap-2">
          <Globe size={14} className="text-slate-400" />
          <select 
            value={selectedWebsite}
            onChange={(e) => setSelectedWebsite(e.target.value)}
            className="text-xs font-bold text-slate-900 bg-transparent border-none p-0 focus:ring-0 cursor-pointer"
          >
            <option>vanguard-app.com</option>
            <option>api.vanguard.io</option>
            <option>docs.vanguard.com</option>
          </select>
        </div>
        <div className="h-4 w-px bg-slate-200"></div>
        <div className="flex items-center gap-2">
          <Server size={14} className="text-slate-400" />
          <select 
            value={selectedEnv}
            onChange={(e) => setSelectedEnv(e.target.value)}
            className="text-xs font-bold text-slate-900 bg-transparent border-none p-0 focus:ring-0 cursor-pointer"
          >
            <option>Production</option>
            <option>Staging</option>
            <option>QA-Automation</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex bg-slate-100 p-1 rounded-xl">
          {(['Baseline', 'Validated', 'Comprehensive'] as OperationalMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setOpMode(mode)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                opMode === mode ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <div className="h-8 w-px bg-slate-200 mx-2"></div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
            <UserCircle size={14} className="text-slate-400" />
            <select 
              value={userRole}
              onChange={(e) => setUserRole(e.target.value as UserRole)}
              className="text-[10px] font-black text-slate-900 bg-transparent border-none p-0 focus:ring-0 cursor-pointer uppercase tracking-widest"
            >
              <option>Admin</option>
              <option>Client Admin</option>
              <option>QA</option>
              <option>Auditor</option>
              <option>Viewer</option>
            </select>
          </div>
          <button className="p-2 text-slate-400 hover:text-slate-900 relative">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
      </div>
    </header>
  );
};
