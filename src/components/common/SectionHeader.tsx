import React from 'react';

export const SectionHeader = ({ title, id, icon: Icon }: { title: string; id: string; icon: any }) => (
  <div id={id} className="flex items-center gap-2 mb-6 pt-8 scroll-mt-16">
    <div className="p-2 bg-white rounded-lg shadow-sm border border-slate-200">
      <Icon size={20} className="text-slate-600" />
    </div>
    <h2 className="text-xl font-bold text-slate-800 tracking-tight">{title}</h2>
    <div className="h-px flex-1 bg-slate-200 ml-4"></div>
  </div>
);
