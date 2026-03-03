import { 
  Layout, 
  CheckCircle2, 
  Activity, 
  Zap, 
  Lock
} from 'lucide-react';

export interface ScanMetadata {
  targetUrl: string;
  environment: 'Testing' | 'Production';
  totalUrls: number;
  timestamp: string;
}

export interface RiskCounts {
  critical: number;
  high: number;
  medium: number;
  low: number;
}

export type EngineStatus = 'PASS' | 'FAIL' | 'ATTENTION';

export interface EngineMetric {
  name: string;
  status: EngineStatus;
  score: number;
  issues: number;
  passed: number;
  icon: any;
}

export interface TopRisk {
  id: string;
  title: string;
  url: string;
  impact: string;
  severity: 'Critical' | 'High' | 'Medium';
}

export interface UrlAnalysis {
  url: string;
  high: number;
  medium: number;
  low: number;
}

export interface IssueDetail {
  id: string;
  title: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  what: string;
  why: string;
  where: string;
  codeSnippet?: string;
  screenshot?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Client Admin' | 'QA' | 'Viewer' | 'Auditor';
  status: 'Active' | 'Inactive' | 'Pending';
  lastLogin: string;
  avatar?: string;
}

export interface VisualDiff {
  id: string;
  url: string;
  baselineImage: string;
  currentImage: string;
  diffImage: string;
  diffPercentage: number;
  status: 'Changed' | 'Unchanged' | 'New';
}

export interface SecurityIssue extends IssueDetail {
  owaspCategory: string;
  cvssScore: number;
}

export interface SSLCertificate {
  domain: string;
  issuer: string;
  validFrom: string;
  validTo: string;
  status: 'Valid' | 'Expiring Soon' | 'Expired';
  daysRemaining: number;
}

export interface RegressionRun {
  id: string;
  date: string;
  totalUrls: number;
  changes: number;
  score: number;
}

export interface PerformanceMetrics {
  cls: number;
  fcp: number;
  lcp: number;
  tbt: number;
  lighthouseScore: number;
  timeline: { time: string; event: string }[];
}

export interface LoadMetrics {
  peakVUs: number;
  rps: number;
  errorRate: number;
  sloBreaches: string[];
  latencyDistribution: {
    percentile: string;
    value: number;
  }[];
}

export interface WaterfallEvent {
  name: string;
  start: number;
  duration: number;
  type: 'html' | 'js' | 'css' | 'img' | 'api';
}

export interface CWVHistory {
  date: string;
  lcp: number;
  cls: number;
  fid: number;
}

export interface TestStep {
  id: string;
  description: string;
  status: 'PASS' | 'FAIL' | 'SKIPPED' | 'RUNNING';
  duration: string;
  screenshot?: string;
  error?: string;
}

export interface FunctionalTest {
  id: string;
  name: string;
  status: 'PASS' | 'FAIL' | 'RUNNING';
  duration: string;
  steps: TestStep[];
  timestamp: string;
}

export type ViewType = 'dashboard' | 'scheduling' | 'regression' | 'discovery' | 'users' | 'settings' | 'security' | 'performance' | 'accessibility' | 'reporting';
export type UserRole = 'Admin' | 'Client Admin' | 'QA' | 'Viewer' | 'Auditor';
export type OperationalMode = 'Baseline' | 'Validated' | 'Comprehensive';
