import { 
  Layout, 
  CheckCircle2, 
  Activity, 
  Zap, 
  Lock
} from 'lucide-react';
import { 
  ScanMetadata, 
  RiskCounts, 
  EngineMetric, 
  TopRisk, 
  UrlAnalysis, 
  IssueDetail, 
  User, 
  RegressionRun, 
  VisualDiff, 
  PerformanceMetrics, 
  LoadMetrics 
} from '../types';

export const MOCK_DATA = {
  metadata: {
    targetUrl: 'https://vanguard-app.com',
    environment: 'Production',
    totalUrls: 142,
    timestamp: '2026-03-02 20:45:00'
  } as ScanMetadata,
  healthScore: 69,
  riskLevel: 'High' as 'Critical' | 'High' | 'Moderate' | 'Low',
  riskCounts: {
    critical: 4,
    high: 12,
    medium: 28,
    low: 45
  } as RiskCounts,
  engines: [
    { name: 'Accessibility', status: 'ATTENTION', score: 82, issues: 12, passed: 88, icon: Layout },
    { name: 'Functional', status: 'PASS', score: 96, issues: 2, passed: 140, icon: CheckCircle2 },
    { name: 'Load Testing', status: 'FAIL', score: 45, issues: 8, passed: 12, icon: Activity },
    { name: 'Performance', status: 'ATTENTION', score: 74, issues: 15, passed: 42, icon: Zap },
    { name: 'Security', status: 'PASS', score: 92, issues: 3, passed: 115, icon: Lock }
  ] as EngineMetric[],
  topRisks: [
    { id: 'R1', title: 'SQL Injection Vulnerability', url: '/api/v1/user/profile', impact: 'Potential data breach and unauthorized access to user database.', severity: 'Critical' },
    { id: 'R2', title: 'P95 Latency Spike', url: '/checkout', impact: 'Users experiencing > 2s delay during peak load, leading to cart abandonment.', severity: 'High' },
    { id: 'R3', title: 'Missing ARIA Labels', url: '/dashboard/settings', impact: 'Screen reader users unable to navigate critical account settings.', severity: 'High' }
  ] as TopRisk[],
  urlAnalysis: [
    { url: '/home', high: 2, medium: 5, low: 10 },
    { url: '/checkout', high: 8, medium: 4, low: 2 },
    { url: '/api/v1/auth', high: 5, medium: 2, low: 1 },
    { url: '/dashboard', high: 1, medium: 8, low: 12 },
    { url: '/settings', high: 3, medium: 6, low: 8 }
  ] as UrlAnalysis[],
  issues: [
    {
      id: 'ISS-001',
      title: 'Unoptimized Hero Image',
      severity: 'High',
      what: 'The main hero image on the landing page is 4.2MB and lacks modern format support (WebP/AVIF).',
      why: 'Large images significantly delay the Largest Contentful Paint (LCP), frustrating users on mobile connections.',
      where: 'https://vanguard-app.com/home - L34 in index.html',
      codeSnippet: '<img src="/assets/hero-large.jpg" alt="Hero" />',
      screenshot: 'https://picsum.photos/seed/hero/800/450'
    },
    {
      id: 'ISS-002',
      title: 'Insecure API Endpoint',
      severity: 'Critical',
      what: 'The /api/v1/debug endpoint is accessible without authentication and leaks environment variables.',
      why: 'Exposes sensitive infrastructure details that can be used to orchestrate a wider system compromise.',
      where: 'https://vanguard-app.com/api/v1/debug',
      codeSnippet: 'app.get("/api/v1/debug", (req, res) => res.json(process.env));'
    }
  ] as IssueDetail[],
  performance: {
    cls: 0.12,
    fcp: 1.2,
    lcp: 3.4,
    tbt: 450,
    lighthouseScore: 72,
    timeline: [
      { time: '0ms', event: 'Navigation Start' },
      { time: '400ms', event: 'First Byte' },
      { time: '1200ms', event: 'FCP' },
      { time: '2100ms', event: 'DOM Content Loaded' },
      { time: '3400ms', event: 'LCP' }
    ]
  } as PerformanceMetrics,
  load: {
    peakVUs: 5000,
    rps: 1250,
    errorRate: 2.4,
    sloBreaches: [
      'P95 Latency > 1000ms (Actual: 1450ms)',
      'Error Rate < 1% (Actual: 2.4%)'
    ],
    latencyDistribution: [
      { percentile: 'Min', value: 45 },
      { percentile: 'Median', value: 210 },
      { percentile: 'P90', value: 850 },
      { percentile: 'P95', value: 1450 },
      { percentile: 'Max', value: 4200 }
    ]
  } as LoadMetrics,
  chartData: {
    engineRadar: [
      { subject: 'Accessibility', A: 82, fullMark: 100 },
      { subject: 'Functional', A: 96, fullMark: 100 },
      { subject: 'Load', A: 45, fullMark: 100 },
      { subject: 'Performance', A: 74, fullMark: 100 },
      { subject: 'Security', A: 92, fullMark: 100 },
    ],
    severityPie: [
      { name: 'Critical', value: 4, fill: '#ef4444' },
      { name: 'High', value: 12, fill: '#f97316' },
      { name: 'Medium', value: 28, fill: '#eab308' },
      { name: 'Low', value: 45, fill: '#3b82f6' },
    ],
    historicalHealth: [
      { date: 'Feb 24', score: 85 },
      { date: 'Feb 25', score: 82 },
      { date: 'Feb 26', score: 78 },
      { date: 'Feb 27', score: 75 },
      { date: 'Feb 28', score: 72 },
      { date: 'Mar 01', score: 70 },
      { date: 'Mar 02', score: 69 },
    ],
    loadTrend: [
      { time: '0m', rps: 0, latency: 120 },
      { time: '5m', rps: 400, latency: 150 },
      { time: '10m', rps: 800, latency: 210 },
      { time: '15m', rps: 1200, latency: 450 },
      { time: '20m', rps: 1250, latency: 1450 },
      { time: '25m', rps: 1000, latency: 850 },
      { time: '30m', rps: 600, latency: 320 },
    ]
  },
  users: [
    { id: 'U1', name: 'Ashok Kumar', email: '276ashokkumar@gmail.com', role: 'Admin', status: 'Active', lastLogin: '2 mins ago' },
    { id: 'U2', name: 'Sarah Chen', email: 'sarah.c@acme.io', role: 'Client Admin', status: 'Active', lastLogin: '1 hour ago' },
    { id: 'U3', name: 'Mike Ross', email: 'm.ross@qa-experts.com', role: 'QA', status: 'Active', lastLogin: '3 hours ago' },
    { id: 'U4', name: 'Elena Rodriguez', email: 'elena.r@vanguard.com', role: 'Auditor', status: 'Inactive', lastLogin: '2 days ago' },
    { id: 'U5', name: 'David Smith', email: 'd.smith@globaltech.com', role: 'Viewer', status: 'Pending', lastLogin: 'Never' },
  ] as User[],
  regressionRuns: [
    { id: 'R459', date: 'Mar 02, 2026', totalUrls: 142, changes: 4, score: 92 },
    { id: 'R458', date: 'Mar 01, 2026', totalUrls: 142, changes: 0, score: 96 },
    { id: 'R452', date: 'Feb 24, 2026', totalUrls: 138, changes: 12, score: 85 },
  ] as RegressionRun[],
  visualDiffs: [
    { 
      id: 'D1', 
      url: '/checkout', 
      baselineImage: 'https://picsum.photos/seed/checkout-old/800/600', 
      currentImage: 'https://picsum.photos/seed/checkout-new/800/600', 
      diffImage: 'https://picsum.photos/seed/checkout-diff/800/600?grayscale', 
      diffPercentage: 2.4,
      status: 'Changed'
    },
    { 
      id: 'D2', 
      url: '/home', 
      baselineImage: 'https://picsum.photos/seed/home-old/800/600', 
      currentImage: 'https://picsum.photos/seed/home-new/800/600', 
      diffImage: 'https://picsum.photos/seed/home-diff/800/600?grayscale', 
      diffPercentage: 0.0,
      status: 'Unchanged'
    },
    { 
      id: 'D3', 
      url: '/api/v1/user', 
      baselineImage: 'https://picsum.photos/seed/api-old/800/600', 
      currentImage: 'https://picsum.photos/seed/api-new/800/600', 
      diffImage: 'https://picsum.photos/seed/api-diff/800/600?grayscale', 
      diffPercentage: 15.8,
      status: 'Changed'
    }
  ] as VisualDiff[],
  security: {
    owaspStats: [
      { category: 'A01:2021-Broken Access Control', count: 4 },
      { category: 'A02:2021-Cryptographic Failures', count: 2 },
      { category: 'A03:2021-Injection', count: 5 },
      { category: 'A04:2021-Insecure Design', count: 1 },
      { category: 'A05:2021-Security Misconfiguration', count: 3 },
      { category: 'A07:2021-Identification and Authentication Failures', count: 2 },
    ],
    sslCerts: [
      { 
        domain: 'vanguard-app.com', 
        issuer: 'DigiCert Global CA G2', 
        validFrom: '2025-01-01', 
        validTo: '2026-01-01', 
        status: 'Valid', 
        daysRemaining: 304 
      },
      { 
        domain: 'api.vanguard.io', 
        issuer: 'Let\'s Encrypt E6', 
        validFrom: '2025-12-01', 
        validTo: '2026-03-01', 
        status: 'Expiring Soon', 
        daysRemaining: 12 
      },
    ],
    issues: [
      {
        id: 'SEC-001',
        title: 'SQL Injection in Search',
        severity: 'Critical',
        owaspCategory: 'A03:2021-Injection',
        cvssScore: 9.8,
        what: 'The search parameter in /api/v1/products is not properly sanitized, allowing for arbitrary SQL execution.',
        why: 'Can lead to full database compromise and data exfiltration.',
        where: '/api/v1/products?q=...',
        codeSnippet: 'const query = `SELECT * FROM products WHERE name LIKE "%${req.query.q}%"`;'
      },
      {
        id: 'SEC-002',
        title: 'Exposed JWT Secret',
        severity: 'Critical',
        owaspCategory: 'A05:2021-Security Misconfiguration',
        cvssScore: 9.1,
        what: 'The JWT signing secret is hardcoded in the source code rather than being loaded from environment variables.',
        why: 'Allows attackers to forge valid authentication tokens and impersonate any user.',
        where: 'src/auth/jwt.strategy.ts:L12',
        codeSnippet: 'secret: "super-secret-key-123"'
      }
    ]
  },
  performanceHistory: [
    { date: '2026-02-24', lcp: 2.1, cls: 0.05, fid: 12 },
    { date: '2026-02-25', lcp: 2.3, cls: 0.06, fid: 15 },
    { date: '2026-02-26', lcp: 2.8, cls: 0.12, fid: 22 },
    { date: '2026-02-27', lcp: 3.1, cls: 0.15, fid: 45 },
    { date: '2026-02-28', lcp: 3.4, cls: 0.12, fid: 38 },
    { date: '2026-03-01', lcp: 3.2, cls: 0.10, fid: 30 },
    { date: '2026-03-02', lcp: 3.4, cls: 0.12, fid: 35 },
  ],
  waterfall: [
    { name: 'index.html', start: 0, duration: 450, type: 'html' },
    { name: 'main.js', start: 450, duration: 1200, type: 'js' },
    { name: 'styles.css', start: 450, duration: 800, type: 'css' },
    { name: 'hero.jpg', start: 1250, duration: 2100, type: 'img' },
    { name: 'api/v1/config', start: 1650, duration: 400, type: 'api' },
    { name: 'vendor.js', start: 1650, duration: 1500, type: 'js' },
    { name: 'logo.svg', start: 2050, duration: 300, type: 'img' },
  ],
  functionalTests: [
    {
      id: 'FT-001',
      name: 'User Authentication Flow',
      status: 'FAIL',
      duration: '4.2s',
      timestamp: '2026-03-02 20:46:12',
      steps: [
        { id: 'S1', description: 'Navigate to login page', status: 'PASS', duration: '0.8s' },
        { id: 'S2', description: 'Enter valid credentials', status: 'PASS', duration: '1.2s' },
        { id: 'S3', description: 'Click login button', status: 'PASS', duration: '0.5s' },
        { id: 'S4', description: 'Verify dashboard redirect', status: 'FAIL', duration: '1.7s', error: 'Timeout waiting for selector ".dashboard-main"', screenshot: 'https://picsum.photos/seed/error1/800/450' }
      ]
    },
    {
      id: 'FT-002',
      name: 'Checkout Process',
      status: 'PASS',
      duration: '8.5s',
      timestamp: '2026-03-02 21:10:05',
      steps: [
        { id: 'S1', description: 'Add item to cart', status: 'PASS', duration: '1.1s' },
        { id: 'S2', description: 'Navigate to checkout', status: 'PASS', duration: '0.9s' },
        { id: 'S3', description: 'Enter shipping details', status: 'PASS', duration: '2.4s' },
        { id: 'S4', description: 'Submit payment', status: 'PASS', duration: '4.1s' }
      ]
    }
  ]
};
