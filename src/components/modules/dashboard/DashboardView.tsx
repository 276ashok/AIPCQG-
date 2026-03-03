import React from 'react';
import { 
  ShieldAlert, 
  Activity, 
  Zap, 
  Lock, 
  AlertCircle, 
  AlertTriangle, 
  Clock, 
  Globe, 
  Layout, 
  FileText, 
  BarChart3, 
  ArrowUpRight,
  Search,
  Filter,
  Printer,
  Download,
  ExternalLink,
  Code2,
  Image as ImageIcon,
  ChevronRight,
  Layers,
  Cpu,
  Gauge,
  TrendingDown,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  ComposedChart,
  Area
} from 'recharts';
import { MOCK_DATA } from '../../../constants/mockData';
import { SeverityBadge } from '../../common/SeverityBadge';
import { StatusChip } from '../../common/StatusChip';
import { SectionHeader } from '../../common/SectionHeader';
import { IssueDetail } from '../../../types';

interface DashboardViewProps {
  filterSeverity: 'All' | 'High+';
  setFilterSeverity: (val: 'All' | 'High+') => void;
  viewMode: 'list' | 'card';
  setViewMode: (val: 'list' | 'card') => void;
  urlSearch: string;
  setUrlSearch: (val: string) => void;
  filteredIssues: IssueDetail[];
  filteredUrlAnalysis: any[];
  setSelectedIssue: (issue: IssueDetail) => void;
  setSelectedUrl: (url: string) => void;
  handlePrint: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  filterSeverity,
  setFilterSeverity,
  viewMode,
  setViewMode,
  urlSearch,
  setUrlSearch,
  filteredIssues,
  filteredUrlAnalysis,
  setSelectedIssue,
  setSelectedUrl,
  handlePrint
}) => {
  return (
    <div className="flex-1 overflow-y-auto p-8 space-y-12 scroll-smooth">
      {/* Hero Stats */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-200 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-700"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-black uppercase tracking-widest">System Health</div>
              <div className="text-slate-400 text-xs font-medium flex items-center gap-1">
                <Clock size={12} /> Last scan: {MOCK_DATA.metadata.timestamp}
              </div>
            </div>
            <div className="flex items-end gap-8">
              <div>
                <h2 className="text-8xl font-black text-slate-900 tracking-tighter leading-none">
                  {MOCK_DATA.healthScore}<span className="text-4xl text-slate-300">/100</span>
                </h2>
                <p className="text-slate-500 font-bold mt-4 flex items-center gap-2">
                  <TrendingDown size={18} className="text-red-500" /> 
                  4% decrease from last baseline
                </p>
              </div>
              <div className="flex-1 h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={MOCK_DATA.chartData.historicalHealth}>
                    <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={4} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-[2.5rem] p-10 shadow-2xl text-white relative overflow-hidden">
          <div className="absolute bottom-0 right-0 opacity-10">
            <ShieldAlert size={200} />
          </div>
          <div className="relative z-10 h-full flex flex-col">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Risk Exposure</p>
            <h3 className="text-4xl font-black mb-8 tracking-tight">{MOCK_DATA.riskLevel} Risk</h3>
            
            <div className="space-y-4 mt-auto">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase">Critical</span>
                <span className="text-xl font-black text-red-500">{MOCK_DATA.riskCounts.critical}</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-red-500" style={{ width: '15%' }}></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase">High</span>
                <span className="text-xl font-black text-orange-500">{MOCK_DATA.riskCounts.high}</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500" style={{ width: '35%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engine Status Grid */}
      <section>
        <SectionHeader title="Governance Engines" id="engines" icon={Cpu} />
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {MOCK_DATA.engines.map((engine) => (
            <div key={engine.name} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 hover:border-slate-900 transition-all group">
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-slate-50 rounded-2xl text-slate-600 group-hover:bg-slate-900 group-hover:text-white transition-all">
                  <engine.icon size={20} />
                </div>
                <StatusChip status={engine.status} />
              </div>
              <h4 className="text-sm font-black text-slate-900 mb-1">{engine.name}</h4>
              <div className="flex items-end gap-2">
                <span className="text-2xl font-black text-slate-900">{engine.score}</span>
                <span className="text-[10px] font-bold text-slate-400 mb-1">SCORE</span>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-500">
                <span>{engine.issues} ISSUES</span>
                <span className="text-emerald-600">{engine.passed} PASSED</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Analysis Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Visualizations */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-black text-slate-900 tracking-tight">Quality Distribution</h3>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-slate-50 rounded-lg transition-colors"><Download size={16} className="text-slate-400" /></button>
                <button onClick={handlePrint} className="p-2 hover:bg-slate-50 rounded-lg transition-colors"><Printer size={16} className="text-slate-400" /></button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={MOCK_DATA.chartData.engineRadar}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
                  <Radar name="Score" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
                </RadarChart>
              </ResponsiveContainer>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MOCK_DATA.chartData.severityPie}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {MOCK_DATA.chartData.severityPie.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Risks Table */}
          <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-black text-slate-900 tracking-tight">Top Risks Identified</h3>
              <button className="text-xs font-bold text-indigo-600 flex items-center gap-1 hover:underline">
                View All Risks <ChevronRight size={14} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Risk Detail</th>
                    <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Severity</th>
                    <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Impact</th>
                    <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {MOCK_DATA.topRisks.map((risk) => (
                    <tr key={risk.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <p className="text-sm font-bold text-slate-900 mb-1">{risk.title}</p>
                        <p className="text-[10px] font-mono text-slate-400">{risk.url}</p>
                      </td>
                      <td className="px-8 py-6">
                        <SeverityBadge severity={risk.severity} />
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-xs text-slate-500 leading-relaxed max-w-xs">{risk.impact}</p>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                          <ExternalLink size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: URL Inventory */}
        <div className="space-y-8">
          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-200 h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-black text-slate-900 tracking-tight">URL Inventory</h3>
              <div className="p-2 bg-slate-50 rounded-xl text-slate-400">
                <Layers size={18} />
              </div>
            </div>
            
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search endpoints..." 
                value={urlSearch}
                onChange={(e) => setUrlSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto pr-2 custom-scrollbar">
              {filteredUrlAnalysis.map((item) => (
                <button 
                  key={item.url} 
                  onClick={() => setSelectedUrl(item.url)}
                  className="w-full text-left p-4 rounded-2xl border border-slate-100 hover:border-indigo-500 hover:shadow-md transition-all group bg-slate-50/30"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-slate-700 truncate max-w-[140px]">{item.url}</span>
                    <ArrowUpRight size={14} className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
                  </div>
                  <div className="flex gap-1.5">
                    {item.high > 0 && <div className="h-1.5 flex-1 bg-red-500 rounded-full"></div>}
                    {item.medium > 0 && <div className="h-1.5 flex-1 bg-orange-500 rounded-full"></div>}
                    {item.low > 0 && <div className="h-1.5 flex-1 bg-blue-500 rounded-full"></div>}
                    {item.high === 0 && item.medium === 0 && item.low === 0 && <div className="h-1.5 flex-1 bg-emerald-500 rounded-full"></div>}
                  </div>
                </button>
              ))}
            </div>

            <button className="w-full mt-6 py-4 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
              <Download size={16} /> Download Full Inventory
            </button>
          </div>
        </div>
      </div>

      {/* Detailed Issue Feed */}
      <section>
        <SectionHeader title="Issue Intelligence Feed" id="issues" icon={FileText} />
        
        <div className="flex items-center justify-between mb-8">
          <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
            <button 
              onClick={() => setFilterSeverity('All')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${filterSeverity === 'All' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
            >
              All Issues
            </button>
            <button 
              onClick={() => setFilterSeverity('High+')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${filterSeverity === 'High+' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Critical & High
            </button>
          </div>

          <div className="flex gap-2">
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg border transition-all ${viewMode === 'list' ? 'bg-white border-slate-900 text-slate-900 shadow-sm' : 'bg-transparent border-slate-200 text-slate-400'}`}
            >
              <Layout size={18} />
            </button>
            <button 
              onClick={() => setViewMode('card')}
              className={`p-2 rounded-lg border transition-all ${viewMode === 'card' ? 'bg-white border-slate-900 text-slate-900 shadow-sm' : 'bg-transparent border-slate-200 text-slate-400'}`}
            >
              <ImageIcon size={18} />
            </button>
          </div>
        </div>

        <div className={viewMode === 'list' ? 'space-y-4' : 'grid grid-cols-1 md:grid-cols-2 gap-6'}>
          {filteredIssues.map((issue) => (
            <div 
              key={issue.id} 
              onClick={() => setSelectedIssue(issue)}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-500 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <SeverityBadge severity={issue.severity} />
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{issue.id}</span>
                  </div>
                  <h4 className="text-lg font-black text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{issue.title}</h4>
                  <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">{issue.what}</p>
                </div>
                {viewMode === 'card' && issue.screenshot && (
                  <div className="w-32 h-32 rounded-2xl overflow-hidden border border-slate-100 shrink-0">
                    <img src={issue.screenshot} alt="Issue" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                )}
                <div className="p-2 bg-slate-50 rounded-xl text-slate-300 group-hover:text-indigo-500 transition-colors self-start">
                  <ChevronRight size={20} />
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                  <Globe size={12} /> {issue.where.split(' - ')[0]}
                </div>
                <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline">View Remediation</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
