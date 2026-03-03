import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, AlertCircle, Code2, ImageIcon, ExternalLink } from 'lucide-react';
import { IssueDetail } from '../../types';
import { SeverityBadge } from '../common/SeverityBadge';

interface IssueDetailModalProps {
  issue: IssueDetail | null;
  onClose: () => void;
}

export const IssueDetailModal: React.FC<IssueDetailModalProps> = ({ issue, onClose }) => {
  return (
    <AnimatePresence>
      {issue && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-4">
                <SeverityBadge severity={issue.severity} />
                <h3 className="text-xl font-black text-slate-900 tracking-tight">{issue.id}: {issue.title}</h3>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition-colors shadow-sm">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <section>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">What is the issue?</label>
                    <p className="text-slate-700 leading-relaxed">{issue.what}</p>
                  </section>
                  <section>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Why does it matter?</label>
                    <p className="text-slate-600 italic leading-relaxed">{issue.why}</p>
                  </section>
                  <section>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Where was it found?</label>
                    <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs font-mono text-slate-500">
                      <AlertCircle size={14} /> {issue.where}
                    </div>
                  </section>
                </div>

                <div className="space-y-6">
                  {issue.screenshot && (
                    <section>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Visual Evidence</label>
                      <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
                        <img src={issue.screenshot} alt="Evidence" className="w-full h-auto" referrerPolicy="no-referrer" />
                      </div>
                    </section>
                  )}
                  {issue.codeSnippet && (
                    <section>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Code Context</label>
                      <div className="bg-slate-900 rounded-2xl p-4 overflow-x-auto border border-slate-800 shadow-inner">
                        <code className="text-indigo-300 text-xs font-mono">{issue.codeSnippet}</code>
                      </div>
                    </section>
                  )}
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <div className="flex gap-3">
                <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-bold shadow-xl hover:bg-slate-800 transition-all flex items-center gap-2">
                  <Code2 size={18} /> Open in IDE
                </button>
                <button className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl text-sm font-bold hover:bg-slate-50 transition-all flex items-center gap-2">
                  <ImageIcon size={18} /> Full Screenshot
                </button>
              </div>
              <button className="flex items-center gap-2 text-indigo-600 font-bold hover:underline">
                View Documentation <ExternalLink size={16} />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
