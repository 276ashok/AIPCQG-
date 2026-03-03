import React, { useState } from 'react';
import { Download, RefreshCw, SearchCode, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_DATA } from '../../../constants/mockData';

export const DiscoveryView = () => {
  const [isCrawling, setIsCrawling] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showAuth, setShowAuth] = useState(false);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');

  const startCrawl = () => {
    setIsCrawling(true);
    setProgress(0);
    
    // Simulate initial auth phase if enabled
    const startDelay = showAuth ? 2000 : 0;
    
    setTimeout(() => {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsCrawling(false);
            return 100;
          }
          return prev + 5;
        });
      }, 200);
    }, startDelay);
  };

  const handleTestAuth = () => {
    setTestStatus('testing');
    setTimeout(() => {
      setTestStatus('success');
      setTimeout(() => setTestStatus('idle'), 3000);
    }, 1500);
  };

  const handleExport = (format: 'csv' | 'json') => {
    const data = MOCK_DATA.urlAnalysis.map(u => ({ 
      url: u.url, 
      high_risks: u.high, 
      medium_risks: u.medium, 
      low_risks: u.low,
      status: u.url.includes('dashboard') || u.url.includes('settings') ? 'Protected' : 'Public'
    }));

    let content: string;
    let mimeType: string;

    if (format === 'json') {
      content = JSON.stringify(data, null, 2);
      mimeType = 'application/json';
    } else {
      const headers = Object.keys(data[0]).join(',');
      const rows = data.map(obj => Object.values(obj).join(',')).join('\n');
      content = `${headers}\n${rows}`;
      mimeType = 'text/csv';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vanguard_url_inventory_${new Date().toISOString().split('T')[0]}.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">URL Discovery</h2>
          <p className="text-slate-500 mt-1 font-medium">Map your application surface area automatically</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => handleExport('csv')}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
          >
            <Download size={14} /> Export CSV
          </button>
          <button 
            onClick={() => handleExport('json')}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
          >
            <Download size={14} /> Export JSON
          </button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 space-y-8">
        <div className="max-w-3xl space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Entry URL</label>
            <div className="flex gap-3">
              <input 
                type="text" 
                placeholder="https://example.com"
                defaultValue="https://vanguard-app.com"
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none"
              />
              <button 
                onClick={startCrawl}
                disabled={isCrawling}
                className={`px-8 py-3 bg-slate-900 text-white rounded-xl text-sm font-bold shadow-lg hover:bg-slate-800 transition-all flex items-center gap-2 ${isCrawling ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isCrawling ? <RefreshCw size={18} className="animate-spin" /> : <SearchCode size={18} />}
                {isCrawling ? 'Crawling...' : 'Start Discovery'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Method</label>
              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold">Crawl (Playwright)</button>
                <button className="flex-1 py-2 bg-slate-50 text-slate-600 border border-slate-200 rounded-lg text-xs font-bold hover:bg-slate-100 transition-all">Sitemap XML</button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Limits</label>
              <div className="flex gap-2">
                <input type="number" placeholder="Max URLs" defaultValue={500} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium" />
                <input type="number" placeholder="Depth" defaultValue={3} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium" />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-6">
            <button 
              onClick={() => setShowAuth(!showAuth)}
              className="flex items-center gap-2 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              <Lock size={14} /> {showAuth ? 'Hide' : 'Configure'} Authenticated Crawling
            </button>
            
            <AnimatePresence>
              {showAuth && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2 space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Login Page URL</label>
                        <input type="text" defaultValue="https://vanguard-app.com/login" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs font-medium" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Username / ID</label>
                        <input type="text" placeholder="admin@vanguard.com" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Password / Secret</label>
                        <input type="password" title="password" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs" />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">User Selector</label>
                        <input type="text" defaultValue="#username" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-[10px] font-mono" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Pass Selector</label>
                        <input type="text" defaultValue="#password" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-[10px] font-mono" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Submit Selector</label>
                        <input type="text" defaultValue="button[type='submit']" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-[10px] font-mono" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" defaultChecked className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                          <span className="text-[10px] font-bold text-slate-600">Auto-detect Login Form</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                          <span className="text-[10px] font-bold text-slate-600">Follow Redirects</span>
                        </label>
                      </div>
                      <button 
                        onClick={handleTestAuth}
                        disabled={testStatus === 'testing'}
                        className={`px-4 py-1.5 border rounded-lg text-[10px] font-bold transition-all shadow-sm ${
                          testStatus === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-600' :
                          testStatus === 'testing' ? 'bg-slate-50 border-slate-200 text-slate-400' :
                          'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {testStatus === 'testing' ? 'Testing...' : 
                         testStatus === 'success' ? 'Auth Verified ✓' : 
                         'Test Authentication'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {isCrawling && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase">
              <span>Crawl Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-indigo-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-400 italic">
              {progress < 10 && showAuth ? 'Authenticating with Playwright session...' : 'Currently scanning: /dashboard/analytics/reports/v2/export...'}
            </p>
          </div>
        )}
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">Discovered Inventory</h3>
          <span className="text-[10px] font-bold text-slate-400 uppercase bg-slate-50 px-2 py-1 rounded">142 URLs Found</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">URL Path</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Depth</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last Scanned</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { path: '/', depth: 0, last: '2 hours ago', type: 'Public' },
                { path: '/checkout', depth: 1, last: '2 hours ago', type: 'Public' },
                { path: '/api/v1/user', depth: 2, last: '5 hours ago', type: 'Protected' },
                { path: '/dashboard/settings', depth: 2, last: '1 day ago', type: 'Protected' },
                { path: '/dashboard/analytics', depth: 2, last: '1 day ago', type: 'Protected' },
                { path: '/admin/users', depth: 3, last: '3 days ago', type: 'Protected' },
                { path: '/pricing', depth: 1, last: '4 hours ago', type: 'Public' },
              ].map((url, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono font-medium text-slate-700">{url.path}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                      url.type === 'Protected' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                    }`}>
                      {url.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-500 text-center">{url.depth}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{url.last}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[10px] font-bold text-slate-900 hover:underline">Run Tests</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
