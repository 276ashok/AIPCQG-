import React, { useState } from 'react';
import { RefreshCw, Play, ChevronRight, ChevronDown, AlertCircle, CheckCircle2, Clock, Image as ImageIcon } from 'lucide-react';
import { MOCK_DATA } from '../../../constants/mockData';
import { VisualDiffViewer } from '../visual-diff/VisualDiffViewer';
import { FunctionalTest, TestStep } from '../../../types';

export const RegressionView = () => {
  const [selectedBaseline, setSelectedBaseline] = useState('R452');
  const [selectedCurrent, setSelectedCurrent] = useState('R459');
  const [expandedTest, setExpandedTest] = useState<string | null>('FT-001');
  const [reRunningStep, setReRunningStep] = useState<string | null>(null);

  const handleReRun = (stepId: string) => {
    setReRunningStep(stepId);
    setTimeout(() => setReRunningStep(null), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Regression Lifecycle</h2>
          <p className="text-slate-500 mt-1 font-medium">Compare quality trends across versions</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-4 py-2 border border-slate-200 rounded-xl shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Baseline:</span>
            <select 
              value={selectedBaseline}
              onChange={(e) => setSelectedBaseline(e.target.value)}
              className="text-xs font-bold text-slate-900 bg-transparent border-none p-0 focus:ring-0 cursor-pointer"
            >
              {MOCK_DATA.regressionRuns.map(run => (
                <option key={run.id} value={run.id}>{run.id} ({run.date})</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 border border-slate-200 rounded-xl shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Current:</span>
            <select 
              value={selectedCurrent}
              onChange={(e) => setSelectedCurrent(e.target.value)}
              className="text-xs font-bold text-slate-900 bg-transparent border-none p-0 focus:ring-0 cursor-pointer"
            >
              {MOCK_DATA.regressionRuns.map(run => (
                <option key={run.id} value={run.id}>{run.id} ({run.date})</option>
              ))}
            </select>
          </div>
          <button className="px-6 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold shadow-lg hover:bg-slate-800 transition-all flex items-center gap-2">
            <RefreshCw size={14} /> Compare Runs
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {[
          { label: 'Fixed Issues', count: 12, trend: '+12', color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'New Failures', count: 4, trend: '-4', color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'Unchanged', count: 85, trend: '0', color: 'text-slate-600', bg: 'bg-slate-50' },
          { label: 'Overall Delta', count: '+8%', trend: 'Improvement', color: 'text-indigo-600', bg: 'bg-indigo-50' },
        ].map((stat, idx) => (
          <div key={idx} className={`${stat.bg} p-6 rounded-3xl border border-white/20 shadow-sm`}>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
            <div className="flex items-end justify-between">
              <h4 className={`text-3xl font-black ${stat.color}`}>{stat.count}</h4>
              <span className="text-[10px] font-bold opacity-60">{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Functional Test Execution Log */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Functional Test Execution Log</h3>
          <div className="flex gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Last Run: 2 mins ago</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          {(MOCK_DATA as any).functionalTests.map((test: FunctionalTest) => (
            <div key={test.id} className="border-b border-slate-100 last:border-0">
              <div 
                className="p-4 flex items-center justify-between hover:bg-slate-50 cursor-pointer transition-colors"
                onClick={() => setExpandedTest(expandedTest === test.id ? null : test.id)}
              >
                <div className="flex items-center gap-4">
                  {expandedTest === test.id ? <ChevronDown size={18} className="text-slate-400" /> : <ChevronRight size={18} className="text-slate-400" />}
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{test.name}</h4>
                    <p className="text-[10px] text-slate-400 font-mono">{test.id} • {test.timestamp}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Clock size={12} className="text-slate-400" />
                    <span className="text-[10px] font-bold text-slate-500">{test.duration}</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                    test.status === 'PASS' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {test.status}
                  </span>
                </div>
              </div>

              {expandedTest === test.id && (
                <div className="bg-slate-50/50 p-6 space-y-4">
                  {test.steps.map((step: TestStep, sIdx: number) => (
                    <div key={step.id} className="flex gap-4 group">
                      <div className="flex flex-col items-center">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          step.status === 'PASS' ? 'bg-emerald-500 text-white' : 
                          step.status === 'FAIL' ? 'bg-red-500 text-white' : 'bg-slate-200 text-slate-500'
                        }`}>
                          {step.status === 'PASS' ? <CheckCircle2 size={12} /> : 
                           step.status === 'FAIL' ? <AlertCircle size={12} /> : sIdx + 1}
                        </div>
                        {sIdx !== test.steps.length - 1 && <div className="w-0.5 flex-1 bg-slate-200 my-1"></div>}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-xs font-bold text-slate-800">{step.description}</p>
                            <p className="text-[10px] text-slate-500 mt-0.5">{step.duration}</p>
                          </div>
                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {step.screenshot && (
                              <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                                <ImageIcon size={14} />
                              </button>
                            )}
                            <button 
                              onClick={(e) => { e.stopPropagation(); handleReRun(step.id); }}
                              disabled={reRunningStep === step.id}
                              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${
                                reRunningStep === step.id 
                                ? 'bg-indigo-100 text-indigo-600' 
                                : 'bg-white border border-slate-200 text-slate-600 hover:border-indigo-500 hover:text-indigo-600'
                              }`}
                            >
                              <RefreshCw size={12} className={reRunningStep === step.id ? 'animate-spin' : ''} />
                              {reRunningStep === step.id ? 'Running...' : 'Re-run Step'}
                            </button>
                          </div>
                        </div>
                        {step.error && (
                          <div className="mt-2 p-3 bg-red-50 border border-red-100 rounded-xl">
                            <p className="text-[10px] font-mono text-red-600 leading-relaxed">{step.error}</p>
                            {step.screenshot && (
                              <div className="mt-3 aspect-video rounded-lg overflow-hidden border border-red-200">
                                <img src={step.screenshot} alt="Error Screenshot" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Visual Diff Analysis</h3>
          <div className="flex gap-2">
            <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> No Change</span>
            <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400"><div className="w-2 h-2 rounded-full bg-red-500"></div> UI Regression</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-8">
          {MOCK_DATA.visualDiffs.map(diff => (
            <div key={diff.id}>
              <VisualDiffViewer diff={diff} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
