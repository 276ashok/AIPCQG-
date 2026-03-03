import React from 'react';

export const RoleBadge = ({ role }: { role: string }) => {
  const colors: Record<string, string> = {
    Admin: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    'Client Admin': 'bg-violet-100 text-violet-700 border-violet-200',
    QA: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Auditor: 'bg-amber-100 text-amber-700 border-amber-200',
    Viewer: 'bg-slate-100 text-slate-700 border-slate-200',
  };
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${colors[role] || 'bg-slate-100 text-slate-600 border-slate-200'}`}>
      {role}
    </span>
  );
};
