import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Clock, 
  Gauge, 
  TrendingUp, 
  Layout, 
  Cpu, 
  Activity,
  ArrowUpRight,
  Play,
  RefreshCw,
  Info,
  History
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  Legend,
  BarChart,
  Bar
} from 'recharts';
import { MOCK_DATA } from '../../../constants/mockData';
import { SectionHeader } from '../../common/SectionHeader';
import { motion, AnimatePresence } from 'motion/react';

export const PerformanceView = () => {
  const [isLive, setIsLive] = useState(false);
  const [liveWaterfall, setLiveWaterfall] = useState(MOCK_DATA.waterfall);
  const [activeMetric, setActiveMetric] = useState<'LCP' | 'FID' | 'CLS'>('LCP');

  const maxTime = Math.max(...liveWaterfall.map(e => e.start + e.duration));

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'html': return 'bg-blue-500';
      case 'js': return 'bg-yellow-500';
      case 'css': return 'bg-indigo-500';
      case 'img': return 'bg-emerald-500';
      case 'api': return 'bg-purple-500';
      default: return 'bg-slate-500';
    }
  };

  // Simulate "Real-time" waterfall updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setLiveWaterfall(prev => prev.map(item => ({
        ...item,
        duration: Math.max(50, item.duration + (Math.random() * 40 - 20))
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, [isLive]);

  const metricColors = {
    LCP: '#6366f1',
    FID: '#10b981',
    CLS: '#f59e0b'
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Performance Analysis</h2>
          <p className="text-slate-500 mt-1 font-medium flex items-center gap-2">
            <Activity size={14} className="text-indigo-500" />
            Real-time Page Load Analysis & Web Vitals
          </p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsLive(!isLive)}
            className={`px-4 py-2 rounded-xl border flex items-center gap-2 transition-all font-bold text-xs uppercase tracking-wider ${
              isLive 
              ? 'bg-red-50 border-red-200 text-red-600 shadow-sm' 
              : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-300'
            }`}
          >
            {isLive ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                Live Monitoring Active
              </>
            ) : (
              <>
                <Play size={14} fill="currentColor" />
                Start Real-time Analysis
              </>
            )}
          </button>
          <div className="bg-indigo-50 px-4 py-2 rounded-xl border border-indigo-100 flex items-center gap-2">
            <Zap className="text-indigo-600" size={18} />
            <span className="text-xs font-bold text-indigo-700 uppercase tracking-tight">Lighthouse: 72/100</span>
          </div>
        </div>
      </div>

      {/* Core Web Vitals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'LCP', full: 'Largest Contentful Paint', value: '3.4s', status: 'Needs Improvement', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
          { label: 'FID', full: 'First Input Delay', value: '35ms', status: 'Good', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
          { label: 'CLS', full: 'Cumulative Layout Shift', value: '0.12', status: 'Needs Improvement', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
        ].map((stat, idx) => (
          <motion.div 
            key={idx} 
            whileHover={{ y: -4 }}
            className={`${stat.bg} p-6 rounded-[2rem] border ${stat.border} shadow-sm relative overflow-hidden group cursor-pointer`}
            onClick={() => setActiveMetric(stat.label as any)}
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</p>
                <Info size={14} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <h4 className={`text-4xl font-black ${stat.color}`}>{stat.value}</h4>
                  <p className="text-[10px] font-bold text-slate-400 mt-1">{stat.full}</p>
                </div>
                <div className="text-right">
                  <span className={`text-[10px] font-black px-2 py-1 rounded-full bg-white/50 border border-white ${stat.color}`}>
                    {stat.status}
                  </span>
                </div>
              </div>
            </div>
            {/* Subtle background decoration */}
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <TrendingUp size={120} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Historical CWV Trends */}
      <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-50 rounded-2xl">
              <History className="text-indigo-600" size={20} />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Core Web Vitals History</h3>
              <p className="text-xs font-medium text-slate-500">7-day historical performance tracking</p>
            </div>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {(['LCP', 'FID', 'CLS'] as const).map(m => (
              <button
                key={m}
                onClick={() => setActiveMetric(m)}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeMetric === m 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MOCK_DATA.performanceHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={metricColors[activeMetric]} stopOpacity={0.2}/>
                  <stop offset="95%" stopColor={metricColors[activeMetric]} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 10, fontWeight: 800, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
                dy={10}
              />
              <YAxis 
                tick={{ fontSize: 10, fontWeight: 800, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-slate-800">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{label}</p>
                        <div className="space-y-1">
                          {payload.map((p: any) => (
                            <div key={p.dataKey} className="flex items-center justify-between gap-8">
                              <span className="text-xs font-bold text-slate-300 uppercase">{p.name}</span>
                              <span className="text-sm font-black" style={{ color: p.color }}>{p.value}{p.name === 'fid' ? 'ms' : p.name === 'lcp' ? 's' : ''}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area 
                type="monotone" 
                dataKey={activeMetric.toLowerCase()} 
                name={activeMetric.toLowerCase()}
                stroke={metricColors[activeMetric]} 
                fillOpacity={1} 
                fill="url(#colorMetric)" 
                strokeWidth={4}
                animationDuration={1000}
              />
              {/* Reference lines for "Good" thresholds */}
              <Legend verticalAlign="top" align="right" height={36} iconType="circle" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Network Waterfall */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <SectionHeader title="Network Waterfall" id="waterfall" icon={Activity} />
          <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Live Analysis</span>
            </div>
            <div className="h-4 w-px bg-slate-200"></div>
            <button 
              onClick={() => setLiveWaterfall([...MOCK_DATA.waterfall])}
              className="text-slate-400 hover:text-indigo-600 transition-colors"
            >
              <RefreshCw size={14} />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between bg-slate-50/50 gap-4">
            <div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">Resource Loading Timeline</h3>
              <p className="text-xs font-medium text-slate-500">Visualizing critical path and resource dependencies</p>
            </div>
            <div className="flex flex-wrap gap-4">
              {['html', 'js', 'css', 'img', 'api'].map(type => (
                <div key={type} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${getTypeColor(type)}`}></div>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{type}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-8">
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {liveWaterfall.map((event, idx) => (
                  <motion.div 
                    layout
                    key={event.name} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-6 group"
                  >
                    <div className="w-40 shrink-0">
                      <p className="text-[11px] font-mono font-bold text-slate-700 truncate group-hover:text-indigo-600 transition-colors">
                        {event.name}
                      </p>
                    </div>
                    <div className="flex-1 h-8 bg-slate-50 rounded-xl relative overflow-hidden border border-slate-100 shadow-inner">
                      <motion.div 
                        layout
                        className={`absolute h-full ${getTypeColor(event.type)} opacity-80 rounded-lg transition-all hover:opacity-100 cursor-pointer group/bar shadow-sm`}
                        style={{ 
                          left: `${(event.start / maxTime) * 100}%`, 
                          width: `${(event.duration / maxTime) * 100}%` 
                        }}
                      >
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/bar:opacity-100 transition-opacity bg-black/10">
                          <span className="text-[9px] font-black text-white drop-shadow-md">{Math.round(event.duration)}ms</span>
                        </div>
                      </motion.div>
                    </div>
                    <div className="w-20 text-right">
                      <p className="text-[11px] font-black text-slate-400 group-hover:text-slate-900 transition-colors">
                        {Math.round(event.duration)}ms
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            <div className="flex flex-col items-start">
              <span>0ms</span>
              <div className="h-2 w-px bg-slate-300 mt-1"></div>
            </div>
            <div className="flex flex-col items-center">
              <span>{Math.round(maxTime / 2)}ms</span>
              <div className="h-2 w-px bg-slate-300 mt-1"></div>
            </div>
            <div className="flex flex-col items-end">
              <span>{Math.round(maxTime)}ms</span>
              <div className="h-2 w-px bg-slate-300 mt-1"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Load Analysis Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-white/10 rounded-2xl">
              <Zap className="text-yellow-400" size={20} />
            </div>
            <h3 className="text-xl font-black tracking-tight">Optimization Insights</h3>
          </div>
          <div className="space-y-4">
            {[
              { title: 'Render Blocking Resources', desc: '3 JS files are blocking the main thread for 850ms.', impact: 'High' },
              { title: 'Unused CSS', desc: '45% of styles.css is not used on this page.', impact: 'Medium' },
              { title: 'Image Compression', desc: 'Hero image could be reduced by 1.2MB using WebP.', impact: 'Critical' }
            ].map((insight, i) => (
              <div key={i} className="bg-white/5 p-5 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-black">{insight.title}</h4>
                  <span className={`text-[10px] font-black px-2 py-1 rounded-lg ${
                    insight.impact === 'Critical' ? 'bg-red-500/20 text-red-400' : 
                    insight.impact === 'High' ? 'bg-orange-500/20 text-orange-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {insight.impact}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">{insight.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-emerald-50 rounded-2xl">
              <Gauge className="text-emerald-600" size={20} />
            </div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Load Distribution</h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_DATA.load.latencyDistribution}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="percentile" 
                  tick={{ fontSize: 10, fontWeight: 800, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 10, fontWeight: 800, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">P95 Latency</span>
              <span className="text-lg font-black text-red-600">1,450ms</span>
            </div>
            <div className="w-full bg-slate-200 h-2 rounded-full mt-2 overflow-hidden">
              <div className="bg-red-500 h-full w-[85%]"></div>
            </div>
            <p className="text-[10px] font-bold text-slate-400 mt-2">Target: &lt; 1,000ms (SLO Breach)</p>
          </div>
        </div>
      </div>
    </div>
  );
};
