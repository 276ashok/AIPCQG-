import React from 'react';

export const SeverityBadge = ({ severity }: { severity: string }) => {
  const colors: Record<string, string> = {
    Critical: 'bg-red-100 text-red-700 border-red-200',
    High: 'bg-orange-100 text-orange-700 border-orange-200',
    Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    Low: 'bg-blue-100 text-blue-700 border-blue-200',
    Moderate: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${colors[severity] || 'bg-slate-100 text-slate-600 border-slate-200'}`}>
      {severity}
    </span>
  );
};
