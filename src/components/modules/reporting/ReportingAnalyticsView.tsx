import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Mail, 
  Calendar, 
  Clock, 
  ChevronRight, 
  Printer, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Zap, 
  Activity,
  ArrowRight,
  Send,
  Loader2,
  PieChart as PieChartIcon,
  BarChart3,
  Globe,
  Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_DATA } from '../../../constants/mockData';
import { reportingService } from '../../../services/reportingService';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';

export const ReportingAnalyticsView: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isScheduling, setIsScheduling] = useState(false);
  const [scheduleSuccess, setScheduleSuccess] = useState(false);
  const [email, setEmail] = useState('276ashokkumar@gmail.com');
  const [frequency, setFrequency] = useState<'Daily' | 'Weekly' | 'Monthly'>('Weekly');
  const [reportType, setReportType] = useState<'Executive Summary' | 'Full Technical' | 'Compliance Only'>('Executive Summary');

  const handleExportPDF = async () => {
    setIsGenerating(true);
    await reportingService.generatePDF('report-preview', `vanguard_report_${new Date().toISOString().split('T')[0]}`);
    setIsGenerating(false);
  };

  const handleScheduleEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsScheduling(true);
    await reportingService.scheduleEmail({
      email,
      frequency,
      reportType,
      time: '09:00 AM'
    });
    setIsScheduling(false);
    setScheduleSuccess(true);
    setTimeout(() => setScheduleSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Reporting & Analytics</h2>
          <p className="text-slate-500 font-medium">Generate structured PDF reports and schedule automated executive summaries.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleExportPDF}
            disabled={isGenerating}
            className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {isGenerating ? <Loader2 className="animate-spin" size={16} /> : <Download size={16} />}
            Export PDF Report
          </button>
          <button 
            onClick={() => window.print()}
            className="px-6 py-3 bg-white text-slate-900 border border-slate-200 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center gap-2"
          >
            <Printer size={16} />
            Print View
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Report Preview Area */}
        <div className="xl:col-span-2 space-y-8">
          <div 
            id="report-preview" 
            className="bg-white rounded-[2.5rem] shadow-xl border border-slate-200 p-12 overflow-hidden relative"
          >
            {/* Report Header */}
            <div className="flex items-start justify-between mb-12 border-b border-slate-100 pb-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white">
                    <ShieldCheck size={24} />
                  </div>
                  <h1 className="text-2xl font-black text-slate-900 tracking-tighter">VANGUARD <span className="text-indigo-600">REPORT</span></h1>
                </div>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Generated on {new Date().toLocaleDateString()} • {new Date().toLocaleTimeString()}</p>
              </div>
              <div className="text-right">
                <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest inline-block mb-2">Status: Validated</div>
                <p className="text-slate-500 text-xs font-bold">Client: Acme Corp</p>
                <p className="text-slate-500 text-xs font-bold">Target: vanguard-app.com</p>
              </div>
            </div>

            {/* Executive Summary Section */}
            <div className="space-y-12">
              <section>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-1.5 h-6 bg-indigo-600 rounded-full"></div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Executive Summary</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Health Score</p>
                    <div className="flex items-end gap-2">
                      <span className="text-4xl font-black text-slate-900">{MOCK_DATA.healthScore}</span>
                      <span className="text-xs font-bold text-slate-400 mb-1.5">/100</span>
                    </div>
                    <div className="mt-4 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600" style={{ width: `${MOCK_DATA.healthScore}%` }}></div>
                    </div>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Risk Level</p>
                    <div className="flex items-center gap-2">
                      <span className={`text-2xl font-black ${MOCK_DATA.riskLevel === 'High' ? 'text-red-600' : 'text-orange-600'}`}>{MOCK_DATA.riskLevel}</span>
                      <AlertCircle size={20} className={MOCK_DATA.riskLevel === 'High' ? 'text-red-600' : 'text-orange-600'} />
                    </div>
                    <p className="text-[10px] font-bold text-slate-500 mt-2 uppercase tracking-wider">{MOCK_DATA.riskCounts.critical + MOCK_DATA.riskCounts.high} High-Impact Issues</p>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Compliance</p>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-black text-emerald-600">92%</span>
                      <ShieldCheck size={20} className="text-emerald-600" />
                    </div>
                    <p className="text-[10px] font-bold text-slate-500 mt-2 uppercase tracking-wider">WCAG 2.1 AA Compliant</p>
                  </div>
                </div>
              </section>

              {/* Visual Analytics */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                  <h4 className="text-sm font-black text-slate-900 mb-6 uppercase tracking-widest">Engine Performance</h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={MOCK_DATA.chartData.engineRadar}>
                        <PolarGrid stroke="#cbd5e1" />
                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 8, fontWeight: 700, fill: '#64748b' }} />
                        <Radar name="Score" dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.2} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                  <h4 className="text-sm font-black text-slate-900 mb-6 uppercase tracking-widest">Severity Distribution</h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={MOCK_DATA.chartData.severityPie}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={70}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {MOCK_DATA.chartData.severityPie.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '8px', fontWeight: 700, textTransform: 'uppercase' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </section>

              {/* Top Risks Table */}
              <section>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-1.5 h-6 bg-red-600 rounded-full"></div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Critical Findings</h3>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-100">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">Issue</th>
                        <th className="px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">Severity</th>
                        <th className="px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest">Location</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {MOCK_DATA.topRisks.slice(0, 3).map((risk) => (
                        <tr key={risk.id}>
                          <td className="px-6 py-4">
                            <p className="text-xs font-bold text-slate-900">{risk.title}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${
                              risk.severity === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                            }`}>
                              {risk.severity}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-[10px] font-mono text-slate-400 truncate max-w-[150px]">{risk.url}</p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            {/* Report Footer */}
            <div className="mt-16 pt-8 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400">
              <p>© 2026 VANGUARD AIPCQG • CONFIDENTIAL</p>
              <p>Page 1 of 1</p>
            </div>
          </div>
        </div>

        {/* Sidebar: Scheduling & Options */}
        <div className="space-y-8">
          {/* Scheduling Card */}
          <div className="bg-slate-900 rounded-[2.5rem] p-8 shadow-2xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Mail size={120} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-indigo-500/20 rounded-xl text-indigo-400">
                  <Calendar size={20} />
                </div>
                <h3 className="text-lg font-black tracking-tight">Email Scheduling</h3>
              </div>
              
              <form onSubmit={handleScheduleEmail} className="space-y-6">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Recipient Email</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="Enter email address"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Frequency</label>
                    <select 
                      value={frequency}
                      onChange={(e) => setFrequency(e.target.value as any)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none"
                    >
                      <option value="Daily">Daily</option>
                      <option value="Weekly">Weekly</option>
                      <option value="Monthly">Monthly</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Report Type</label>
                    <select 
                      value={reportType}
                      onChange={(e) => setReportType(e.target.value as any)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none"
                    >
                      <option value="Executive Summary">Executive</option>
                      <option value="Full Technical">Technical</option>
                      <option value="Compliance Only">Compliance</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isScheduling}
                  className="w-full py-4 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl hover:bg-indigo-500 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isScheduling ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} />}
                  Schedule Report
                </button>
              </form>

              <AnimatePresence>
                {scheduleSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-6 p-4 bg-emerald-500/20 border border-emerald-500/30 rounded-2xl flex items-center gap-3"
                  >
                    <CheckCircle2 className="text-emerald-400" size={18} />
                    <p className="text-xs font-bold text-emerald-400">Schedule saved successfully!</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Export Options Card */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200">
            <h3 className="text-lg font-black text-slate-900 tracking-tight mb-6">Export Options</h3>
            <div className="space-y-4">
              <button className="w-full p-4 rounded-2xl border border-slate-100 hover:border-indigo-500 hover:bg-slate-50 transition-all flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 rounded-xl text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-all">
                    <PieChartIcon size={18} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-slate-900">Raw Data (CSV)</p>
                    <p className="text-[10px] text-slate-400">Full issue inventory</p>
                  </div>
                </div>
                <Download size={16} className="text-slate-300" />
              </button>
              <button className="w-full p-4 rounded-2xl border border-slate-100 hover:border-indigo-500 hover:bg-slate-50 transition-all flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 rounded-xl text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-all">
                    <BarChart3 size={18} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-slate-900">Analytics (JSON)</p>
                    <p className="text-[10px] text-slate-400">Machine-readable data</p>
                  </div>
                </div>
                <Download size={16} className="text-slate-300" />
              </button>
              <button className="w-full p-4 rounded-2xl border border-slate-100 hover:border-indigo-500 hover:bg-slate-50 transition-all flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 rounded-xl text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-all">
                    <Globe size={18} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-slate-900">Share Link</p>
                    <p className="text-[10px] text-slate-400">Public dashboard URL</p>
                  </div>
                </div>
                <ArrowRight size={16} className="text-slate-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
