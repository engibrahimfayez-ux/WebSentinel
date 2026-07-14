export interface ComplianceIssue {
  id: string;
  category: 'privacy' | 'cookies' | 'security' | 'consent' | 'accessibility';
  severity: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  remediation: string;
  status: 'passed' | 'warning' | 'failed';
  businessImpact?: string;
  executiveSummary?: string;
  estimatedFine?: string;
  articleReference?: string;
}

export interface ScanResult {
  id: string;
  url: string;
  standard: 'GDPR' | 'CCPA' | 'HIPAA' | 'WCAG' | 'SOC2' | 'COPPA';
  timestamp: string;
  score: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  issues: ComplianceIssue[];
  executiveSummary?: string;
  businessRiskRating?: 'Minimal Risk' | 'Moderate Risk' | 'Critical Risk';
  estimatedMaxFine?: string;
  remediationPriority?: 'Low' | 'Medium' | 'High' | 'Urgent';
  meta: {
    sslValid: boolean;
    cookieBannerDetected: boolean;
    privacyPolicyUrl: string | null;
    termsUrl: string | null;
    formConsentValid: boolean;
    emailSent: boolean;
    usingSupabase: boolean;
  };
}

export interface SubscriptionStatus {
  tier: 'free' | 'pro' | 'enterprise';
  active: boolean;
  customerId: string | null;
  subscriptionId: string | null;
  renewsAt: string | null;
}

export interface IntegrationStatus {
  supabase: boolean;
  lemonSqueezy: boolean;
  resend: boolean;
  gemini: boolean;
}

export interface UserSession {
  email: string | null;
  subscription: SubscriptionStatus;
}
