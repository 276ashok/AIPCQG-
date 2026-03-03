import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Lock, 
  AlertCircle, 
  ShieldCheck, 
  ExternalLink, 
  ChevronRight,
  Globe,
  FileText,
  RefreshCw,
  Bell,
  CheckCircle,
  ShieldX
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { MOCK_DATA } from '../../../constants/mockData';
import { SeverityBadge } from '../../common/SeverityBadge';
import { SectionHeader } from '../../common/SectionHeader';
import { mapIssueToOWASP } from '../../../services/securityService';
import { motion, AnimatePresence } from 'motion/react';

export const SecurityView = () => {
  const [sslCerts, setSslCerts] = useState(MOCK_DATA.security.sslCerts);
  const [isScanning, setIsScanning] = useState(false);
  const [issues, setIssues] = useState(MOCK_DATA.security.issues.map(issue => ({
    ...issue,
    owaspCategory: mapIssueToOWASP(issue as any)
  })));
  const [alerts, setAlerts] = useState<{id: string, message: string, type: 'warning' | 'error'}[]>([]);

  const COLORS = ['#ef4444', '#f97316', '#eab308', '#3b82f6', '#6366f1', '#8b5cf6'];

  const runSslScan = async () => {
    setIsScanning(true);
    const domains = ['vanguard-app.com', 'api.vanguard.io', 'google.com'];
    const results = [];
    const newAlerts = [];

    for (const domain of domains) {
      try {
        const response = await fetch('/api/security/ssl-check', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ domain })
        });
        const data = await response.json();
        if (response.ok) {
          results.push(data);
          if (data.daysRemaining < 30) {
            newAlerts.push({
              id: `ssl-${domain}`,
              message: `SSL Certificate for ${domain} expires in ${data.daysRemaining} days!`,
              type: data.daysRemaining < 7 ? 'error' as const : 'warning' as const
            });
          }
        }
      } catch (error) {
        console.error(`Failed to scan ${domain}:`, error);
      }
    }

    if (results.length > 0) {
      setSslCerts(results);
    }
    setAlerts(newAlerts);
    setIsScanning(false);
  };

  useEffect(() => {
    // Initial scan simulation or real scan
    const initialAlerts = sslCerts
      .filter(cert => cert.daysRemaining < 30)
      .map(cert => ({
        id: `ssl-${cert.domain}`,
        message: `SSL Certificate for ${cert.domain} expires in ${cert.daysRemaining} days!`,
        type: cert.daysRemaining < 15 ? 'error' as const : 'warning' as const
      }));
    setAlerts(initialAlerts);
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Security Governance</h2>
          <p className="text-slate-500 mt-1 font-medium">OWASP Compliance & Infrastructure Security</p>
        </div>
        <div className="flex gap-3">
          <AnimatePresence>
            {alerts.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-red-50 px-4 py-2 rounded-xl border border-red-100 flex items-center gap-2"
              >
                <Bell className="text-red-600 animate-bounce" size={18} />
                <span className="text-xs font-bold text-red-700 uppercase">{alerts.length} Security Alerts</span>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 flex items-center gap-2">
            <ShieldCheck className="text-emerald-600" size={18} />
            <span className="text-xs font-bold text-emerald-700 uppercase">SOC2 Compliant</span>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      {alerts.length > 0 && (
        <section className="bg-red-50 border border-red-100 rounded-[2rem] p-6">
          <div className="flex items-center gap-2 mb-4">
            <ShieldAlert className="text-red-600" size={20} />
            <h3 className="text-sm font-black text-red-900 uppercase tracking-widest">Critical Security Alerts</h3>
          </div>
          <div className="space-y-3">
            {alerts.map(alert => (
              <div key={alert.id} className={`flex items-center justify-between p-4 rounded-2xl border ${alert.type === 'error' ? 'bg-white border-red-200' : 'bg-white/50 border-amber-200'}`}>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${alert.type === 'error' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                    <AlertCircle size={16} />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{alert.message}</span>
                </div>
                <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900">Dismiss</button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SSL Certificates Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <SectionHeader title="SSL Certificate Monitoring" id="ssl" icon={Lock} />
          <button 
            onClick={runSslScan}
            disabled={isScanning}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all disabled:opacity-50"
          >
            <RefreshCw size={14} className={isScanning ? 'animate-spin' : ''} />
            {isScanning ? 'Scanning...' : 'Scan Certificates'}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sslCerts.map((cert, idx) => (
            <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 flex flex-col justify-between">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-2xl ${cert.daysRemaining > 30 ? 'bg-emerald-50 text-emerald-600' : cert.daysRemaining > 7 ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'}`}>
                    <Globe size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-900">{cert.domain}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{cert.issuer}</p>
                  </div>
                </div>
                {cert.daysRemaining > 30 ? (
                  <CheckCircle className="text-emerald-500" size={18} />
                ) : (
                  <ShieldX className="text-red-500" size={18} />
                )}
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Expires On</p>
                  <p className="text-xs font-black text-slate-700">{new Date(cert.validTo).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <div className={`text-xl font-black ${cert.daysRemaining > 30 ? 'text-emerald-600' : cert.daysRemaining > 7 ? 'text-amber-600' : 'text-red-600'}`}>
                    {cert.daysRemaining}
                  </div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Days Left</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* OWASP Distribution */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] p-8 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight">OWASP Top 10 Distribution</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Automated Vulnerability Mapping</p>
            </div>
            <div className="p-2 bg-slate-50 rounded-xl text-slate-400">
              <ShieldAlert size={18} />
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_DATA.security.owaspStats} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="category" 
                  type="category" 
                  width={150} 
                  tick={{ fontSize: 9, fontWeight: 700, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                  {MOCK_DATA.security.owaspStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Security Score Card */}
        <div className="bg-slate-900 rounded-[2rem] p-8 shadow-2xl text-white flex flex-col justify-between">
          <div>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Security Posture</p>
            <h3 className="text-4xl font-black mb-2 tracking-tight">92<span className="text-xl text-slate-500">/100</span></h3>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
              <ShieldCheck size={14} /> Strong Compliance
            </div>
          </div>
          
          <div className="space-y-4 mt-8">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Vulnerabilities</span>
              <span className="text-sm font-black text-red-500">2 Critical</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Patch Status</span>
              <span className="text-sm font-black text-emerald-500">Up to date</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Last Audit</span>
              <span className="text-sm font-black text-slate-300">Today</span>
            </div>
          </div>

          <button className="w-full mt-8 py-3 bg-white text-slate-900 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl hover:bg-slate-100 transition-all">
            Generate Audit Report
          </button>
        </div>
      </div>

      {/* Security Issues Feed */}
      <section>
        <SectionHeader title="Security Vulnerabilities" id="sec-issues" icon={FileText} />
        <div className="space-y-4">
          {issues.map((issue) => (
            <div 
              key={issue.id} 
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-red-500 transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <SeverityBadge severity={issue.severity as any} />
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{issue.id}</span>
                    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-indigo-50 border border-indigo-100">
                      <ShieldCheck size={10} className="text-indigo-500" />
                      <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
                        {issue.owaspCategory}
                      </span>
                    </div>
                  </div>
                  <h4 className="text-lg font-black text-slate-900 mb-2 group-hover:text-red-600 transition-colors">{issue.title}</h4>
                  <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">{issue.what}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-slate-900">{issue.cvssScore}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">CVSS Score</div>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl text-slate-300 group-hover:text-red-500 transition-colors self-start">
                  <ChevronRight size={20} />
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                  <AlertCircle size={12} /> Found at: {issue.where}
                </div>
                <div className="flex gap-4">
                  <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-900">View Details</button>
                  <button className="text-[10px] font-black text-red-600 uppercase tracking-widest hover:underline">Request Fix</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
