// ── Domain types ─────────────────────────────────────────────────────────────

export interface User {
  full_name: string;
  email: string;
  role: string;
}

export interface UseCase {
  type: 'extraction' | 'classification';
  name: string;
}

export interface Profile {
  id: number | string;
  appName: string;
  appId: string;
  contactEmail: string;
  useCases: UseCase[];
  isActive: boolean;
  approvers: string[];
  fids: string[];
  sids: string[];
  documentType: string;
  selectedDocConfigs: (string | number)[];
  roles?: string[];
}

export interface DocumentConfig {
  id: number | string;
  name: string;
  fileName?: string;
  type?: string;
  typeLabel?: string;
  configs?: {
    extraction?: { enabled: boolean; engine?: string; model?: string; mode?: string; temperature?: number; fields?: string[] };
    split?: { enabled: boolean; model?: string; categories?: string[] };
    parse?: { enabled: boolean; engine?: string; outputFormat?: string };
    redaction?: { enabled: boolean; patterns?: string[]; method?: string };
  };
}

export type TransactionStatus = 'completed' | 'failed' | 'processing' | 'pending' | 'rejected';

export interface TransactionStep {
  name: string;
  status: string;
  time: string;
  error?: string;
}

export interface Transaction {
  id: string;
  file: string;
  profile?: string;
  status: TransactionStatus;
  time?: string;
  useCase?: string;
  submittedAt?: string;
  completedAt?: string | null;
  duration?: string | null;
  engine?: string;
  model?: string;
  pages?: number;
  fieldsExtracted?: number | null;
  confidence?: number | null;
  ingestion?: string;
  source?: string;
  errorMessage?: string;
  rejectedBy?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  steps?: TransactionStep[];
}

export interface VolumeDataPoint {
  day?: string;
  date?: string;
  completed: number;
  failed: number;
  total?: number;
}

export type FieldType = 'text' | 'nested' | 'tabular';

export interface Field {
  id?: string;
  name: string;
  type: FieldType;
  description?: string;
  children?: Field[];
}

// ── Auth types ────────────────────────────────────────────────────────────────

export type AuthErrorType = 'auth_required' | 'user_not_registered' | 'unknown';

export type AuthError = {
  type: AuthErrorType;
  message: string;
} | null;

export interface AuthContextType {
  user: User;
  isAuthenticated: boolean;
  isLoadingAuth: boolean;
  isLoadingPublicSettings: boolean;
  authError: AuthError;
  appPublicSettings: unknown;
  logout: () => void;
  navigateToLogin: () => void;
  checkAppState: () => void;
}

// ── Analytics types ───────────────────────────────────────────────────────────

export interface EngineDataPoint {
  name: string;
  value: number;
  color: string;
}

export interface DocTypeDataPoint {
  type: string;
  count: number;
  success: number;
}

export interface LatencyDataPoint {
  label: string;
  value: number;
}

export interface KnowledgeBaseEntry {
  id?: string;
  topic: string;
  content: string;
}
