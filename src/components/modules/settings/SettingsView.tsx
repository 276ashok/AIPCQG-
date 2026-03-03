import React from 'react';
import { Workflow, ImageIcon, Save, Link2 } from 'lucide-react';

export const SettingsView = () => (
  <div className="space-y-8">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Platform Configuration</h2>
        <p className="text-slate-500 mt-1 font-medium">Manage white-labeling and system integrations</p>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* White Labeling */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600"><Workflow size={20} /></div>
          <h3 className="text-lg font-bold text-slate-900">White-Labeling (FR-11)</h3>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Brand Logo</label>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400">
                <ImageIcon size={24} />
              </div>
              <button className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all">Upload New Logo</button>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Primary Brand Color</label>
            <div className="flex items-center gap-3">
              <input type="color" defaultValue="#0f172a" className="w-10 h-10 rounded-lg border-none p-0 cursor-pointer" />
              <input type="text" defaultValue="#0F172A" className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-mono font-bold" />
            </div>
          </div>
          <button className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-bold shadow-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
            <Save size={14} /> Save Branding Settings
          </button>
        </div>
      </div>

      {/* Integrations */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-orange-50 rounded-lg text-orange-600"><Link2 size={20} /></div>
          <h3 className="text-lg font-bold text-slate-900">System Integrations (FR-9)</h3>
        </div>
        <div className="space-y-4">
          {[
            { name: 'Jira Software', status: 'Connected', icon: 'https://cdn.worldvectorlogo.com/logos/jira-1.svg' },
            { name: 'Bitbucket', status: 'Connected', icon: 'https://cdn.worldvectorlogo.com/logos/bitbucket-icon.svg' },
            { name: 'BrowserStack', status: 'Not Connected', icon: 'https://cdn.worldvectorlogo.com/logos/browserstack.svg' },
          ].map((int, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <img src={int.icon} alt={int.name} className="w-6 h-6 grayscale opacity-60" referrerPolicy="no-referrer" />
                <div>
                  <p className="text-sm font-bold text-slate-900">{int.name}</p>
                  <p className={`text-[10px] font-bold uppercase ${int.status === 'Connected' ? 'text-emerald-600' : 'text-slate-400'}`}>{int.status}</p>
                </div>
              </div>
              <button className="text-[10px] font-bold text-slate-900 hover:underline">Configure</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
