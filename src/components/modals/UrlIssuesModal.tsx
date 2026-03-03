import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Layers, ChevronRight } from 'lucide-react';
import { IssueDetail } from '../../types';
import { SeverityBadge } from '../common/SeverityBadge';

interface UrlIssuesModalProps {
  url: string | null;
  issues: IssueDetail[];
  onClose: () => void;
  onSelectIssue: (issue: IssueDetail) => void;
}

export const UrlIssuesModal: React.FC<UrlIssuesModalProps> = ({ url, issues, onClose, onSelectIssue }) => {
  return (
    <AnimatePresence>
      {url && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute right-0 top-0 bottom-0 w-full max-w-xl bg-white shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600 shadow-sm">
                  <Layers size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">Endpoint Analysis</h3>
                  <p className="text-[10px] font-mono font-bold text-slate-400 truncate max-w-[300px]">{url}</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition-colors shadow-sm">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Identified Issues</h4>
                <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-black text-slate-500">{issues.length} TOTAL</span>
              </div>

              {issues.length > 0 ? (
                issues.map((issue) => (
                  <button 
                    key={issue.id} 
                    onClick={() => onSelectIssue(issue)}
                    className="w-full text-left p-6 rounded-3xl border border-slate-100 hover:border-indigo-500 hover:shadow-xl transition-all group bg-slate-50/30"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <SeverityBadge severity={issue.severity} />
                      <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{issue.id}</span>
                    </div>
                    <h5 className="text-sm font-black text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{issue.title}</h5>
                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{issue.what}</p>
                    <div className="mt-4 flex items-center justify-end text-indigo-600 font-bold text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                      View Details <ChevronRight size={12} />
                    </div>
                  </button>
                ))
              ) : (
                <div className="h-64 flex flex-col items-center justify-center text-slate-300 space-y-4">
                  <Layers size={48} className="opacity-20" />
                  <p className="text-sm font-bold">No critical issues found for this endpoint</p>
                </div>
              )}
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100">
              <button className="w-full py-4 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all">
                Run Deep Scan on Endpoint
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
