import React from 'react';
import { Plus, Settings2, Trash2, Clock, Play } from 'lucide-react';

export const SchedulingView = () => (
  <div className="space-y-8">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Test Scheduling</h2>
        <p className="text-slate-500 mt-1 font-medium">Automate your quality governance cycles</p>
      </div>
      <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-bold shadow-xl hover:bg-slate-800 transition-all">
        <Plus size={18} /> Create New Schedule
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { name: 'Daily Baseline', freq: 'Every day at 02:00', domains: ['Functional', 'Accessibility'], mode: 'Baseline', status: 'Active' },
        { name: 'Weekly Comprehensive', freq: 'Every Monday at 04:00', domains: ['All'], mode: 'Comprehensive', status: 'Active' },
        { name: 'Security Audit', freq: 'Every 1st of Month', domains: ['Security'], mode: 'Validated', status: 'Paused' },
      ].map((item, idx) => (
        <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 hover:border-slate-900 transition-all group">
          <div className="flex items-center justify-between mb-4">
            <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${item.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
              {item.status}
            </div>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-1.5 text-slate-400 hover:text-slate-900 transition-colors"><Settings2 size={14} /></button>
              <button className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"><Trash2 size={14} /></button>
            </div>
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">{item.name}</h3>
          <p className="text-xs text-slate-500 mb-4 flex items-center gap-1"><Clock size={12} /> {item.freq}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {item.domains.map(d => (
              <span key={d} className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">{d}</span>
            ))}
            <span className="px-2 py-0.5 bg-indigo-50 rounded text-[10px] font-bold text-indigo-600">{item.mode}</span>
          </div>
          <button className="w-full py-2 bg-slate-50 text-slate-900 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
            <Play size={12} /> Run Now
          </button>
        </div>
      ))}
    </div>
  </div>
);
