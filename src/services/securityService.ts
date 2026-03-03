
export enum OWASPCategory {
  A01 = 'A01:2021-Broken Access Control',
  A02 = 'A02:2021-Cryptographic Failures',
  A03 = 'A03:2021-Injection',
  A04 = 'A04:2021-Insecure Design',
  A05 = 'A05:2021-Security Misconfiguration',
  A06 = 'A06:2021-Vulnerable and Outdated Components',
  A07 = 'A07:2021-Identification and Authentication Failures',
  A08 = 'A08:2021-Software and Data Integrity Failures',
  A09 = 'A09:2021-Security Logging and Monitoring Failures',
  A10 = 'A10:2021-Server-Side Request Forgery (SSRF)',
}

export interface SecurityIssue {
  id: string;
  title: string;
  what: string;
  where: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  cvssScore: number;
  owaspCategory?: string;
}

export const mapIssueToOWASP = (issue: Partial<SecurityIssue>): string => {
  const text = `${issue.title} ${issue.what}`.toLowerCase();

  if (text.includes('access control') || text.includes('permission') || text.includes('unauthorized') || text.includes('privilege')) {
    return OWASPCategory.A01;
  }
  if (text.includes('crypto') || text.includes('encryption') || text.includes('password') || text.includes('hashing') || text.includes('ssl') || text.includes('tls')) {
    return OWASPCategory.A02;
  }
  if (text.includes('injection') || text.includes('sql') || text.includes('xss') || text.includes('cross-site scripting')) {
    return OWASPCategory.A03;
  }
  if (text.includes('design') || text.includes('architecture') || text.includes('logic')) {
    return OWASPCategory.A04;
  }
  if (text.includes('config') || text.includes('header') || text.includes('default') || text.includes('misconfiguration')) {
    return OWASPCategory.A05;
  }
  if (text.includes('outdated') || text.includes('vulnerable component') || text.includes('dependency') || text.includes('version')) {
    return OWASPCategory.A06;
  }
  if (text.includes('auth') || text.includes('login') || text.includes('session') || text.includes('token') || text.includes('mfa')) {
    return OWASPCategory.A07;
  }
  if (text.includes('integrity') || text.includes('deserialization') || text.includes('update')) {
    return OWASPCategory.A08;
  }
  if (text.includes('log') || text.includes('monitor') || text.includes('audit')) {
    return OWASPCategory.A09;
  }
  if (text.includes('ssrf') || text.includes('request forgery') || text.includes('internal network')) {
    return OWASPCategory.A10;
  }

  return 'Uncategorized';
};
