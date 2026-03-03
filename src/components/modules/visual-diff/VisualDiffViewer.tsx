import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, Maximize2, Info, MousePointer2 } from 'lucide-react';
import { VisualDiff } from '../../../types';

export const VisualDiffViewer = ({ diff }: { diff: VisualDiff }) => {
  const [mode, setMode] = useState<'side-by-side' | 'overlay' | 'diff'>('side-by-side');
  const [isAccepted, setIsAccepted] = useState<boolean | null>(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoverPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className={`bg-white rounded-3xl border transition-all duration-500 overflow-hidden shadow-sm ${
      isAccepted === true ? 'border-emerald-200 shadow-emerald-100/50' : 
      isAccepted === false ? 'border-red-200 shadow-red-100/50' : 'border-slate-200'
    }`}>
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${diff.diffPercentage > 0 ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
          <span className="text-xs font-mono font-bold text-slate-700">{diff.url}</span>
          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
            diff.diffPercentage > 5 ? 'bg-red-50 text-red-600 border-red-100' : 
            diff.diffPercentage > 0 ? 'bg-amber-50 text-amber-600 border-amber-100' : 
            'bg-emerald-50 text-emerald-600 border-emerald-100'
          }`}>
            {diff.diffPercentage}% Delta
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex bg-slate-200 p-1 rounded-lg">
            {(['side-by-side', 'overlay', 'diff'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-all ${
                  mode === m ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {m.replace('-', ' ')}
              </button>
            ))}
          </div>
          <div className="h-4 w-px bg-slate-200"></div>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsAccepted(false)}
              className={`p-1.5 rounded-lg transition-all ${isAccepted === false ? 'bg-red-500 text-white' : 'text-slate-400 hover:bg-red-50 hover:text-red-500'}`}
            >
              <X size={14} />
            </button>
            <button 
              onClick={() => setIsAccepted(true)}
              className={`p-1.5 rounded-lg transition-all ${isAccepted === true ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:bg-emerald-50 hover:text-emerald-500'}`}
            >
              <Check size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <AnimatePresence mode="wait">
          {mode === 'side-by-side' && (
            <motion.div 
              key="side"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Baseline Version</p>
                  <span className="text-[10px] font-mono text-slate-400">1920 × 1080</span>
                </div>
                <div 
                  className="relative aspect-video bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 cursor-crosshair"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  onMouseMove={handleMouseMove}
                >
                  <img src={diff.baselineImage} alt="Baseline" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  {isHovering && (
                    <div 
                      className="absolute pointer-events-none border-2 border-indigo-500 rounded-full w-20 h-20 -ml-10 -mt-10 shadow-2xl overflow-hidden bg-white"
                      style={{ left: `${hoverPos.x}%`, top: `${hoverPos.y}%` }}
                    >
                      <img 
                        src={diff.baselineImage} 
                        className="absolute max-w-none w-[500%] h-[500%]" 
                        style={{ left: `-${hoverPos.x * 5}%`, top: `-${hoverPos.y * 5}%` }}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Current Version</p>
                  <span className="text-[10px] font-mono text-slate-400">1920 × 1080</span>
                </div>
                <div 
                  className="relative aspect-video bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 cursor-crosshair"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  onMouseMove={handleMouseMove}
                >
                  <img src={diff.currentImage} alt="Current" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  {isHovering && (
                    <div 
                      className="absolute pointer-events-none border-2 border-indigo-500 rounded-full w-20 h-20 -ml-10 -mt-10 shadow-2xl overflow-hidden bg-white"
                      style={{ left: `${hoverPos.x}%`, top: `${hoverPos.y}%` }}
                    >
                      <img 
                        src={diff.currentImage} 
                        className="absolute max-w-none w-[500%] h-[500%]" 
                        style={{ left: `-${hoverPos.x * 5}%`, top: `-${hoverPos.y * 5}%` }}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {mode === 'overlay' && (
            <motion.div 
              key="overlay"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="relative aspect-video bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 group"
            >
              <img src={diff.baselineImage} alt="Baseline" className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
              <motion.div 
                className="absolute inset-0 w-full h-full overflow-hidden border-r-2 border-indigo-500 shadow-[10px_0_30px_rgba(0,0,0,0.2)]"
                initial={{ width: '50%' }}
                whileHover={{ width: '100%' }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                <img src={diff.currentImage} alt="Current" className="absolute inset-0 w-full h-full object-cover max-w-none" style={{ width: '100vw' }} referrerPolicy="no-referrer" />
              </motion.div>
              <div className="absolute top-4 right-4 flex gap-2">
                <div className="bg-black/50 text-white px-3 py-1 rounded-full text-[10px] font-bold backdrop-blur-md flex items-center gap-2">
                  <MousePointer2 size={10} /> Hover to Slide
                </div>
              </div>
            </motion.div>
          )}

          {mode === 'diff' && (
            <motion.div 
              key="diff"
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(10px)' }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Difference Heatmap</p>
                <div className="flex gap-4">
                  <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div> Removed
                  </span>
                  <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Added
                  </span>
                </div>
              </div>
              <div className="aspect-video bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 relative group">
                <img src={diff.diffImage} alt="Diff" className="w-full h-full object-contain opacity-80 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between pt-6 border-t border-slate-100">
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <Info size={14} className="text-slate-400" />
              <span className="text-[10px] font-bold text-slate-500">Detected 4 layout shifts, 2 color changes</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-[10px] font-bold hover:bg-slate-100 transition-all">
              <Maximize2 size={12} /> Fullscreen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
