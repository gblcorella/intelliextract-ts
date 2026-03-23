/**
 * Data Service Layer
 * Simulates async service calls backed by local JSON data files.
 * Replace fetch() calls here when a real API is available.
 */

import type {
  Profile,
  DocumentConfig,
  Transaction,
  VolumeDataPoint,
  EngineDataPoint,
  DocTypeDataPoint,
  LatencyDataPoint,
} from '@/types';
import { PROFILES_DATA } from "@/components/data/profiles";
import { DOCUMENT_CONFIGS_DATA } from "@/components/data/documentConfigs";
import { TRANSACTIONS_DATA } from "@/components/data/transactions";
import {
  ENGINE_DATA,
  DOC_TYPE_DATA,
  LATENCY_DATA,
  VOLUME_DATA,
  DASHBOARD_VOLUME,
  RECENT_TRANSACTIONS,
} from "@/components/data/analytics";

const delay = (ms = 300): Promise<void> => new Promise((r) => setTimeout(r, ms));

// ── Profiles ────────────────────────────────────────────────────────────────
let _profiles: Profile[] = [...PROFILES_DATA];

export const profilesService = {
  getAll: async (): Promise<Profile[]> => { await delay(); return [..._profiles]; },
  create: async (data: Omit<Profile, 'id'>): Promise<Profile> => { await delay(); const item: Profile = { ...data, id: Date.now() }; _profiles = [..._profiles, item]; return item; },
  update: async (id: Profile['id'], data: Partial<Profile>): Promise<Profile | undefined> => { await delay(); _profiles = _profiles.map((p) => p.id === id ? { ...p, ...data } : p); return _profiles.find((p) => p.id === id); },
  remove: async (id: Profile['id']): Promise<void> => { await delay(); _profiles = _profiles.filter((p) => p.id !== id); },
};

// ── Document Configs ─────────────────────────────────────────────────────────
let _docConfigs: DocumentConfig[] = [...DOCUMENT_CONFIGS_DATA];

export const documentConfigsService = {
  getAll: async (): Promise<DocumentConfig[]> => { await delay(); return [..._docConfigs]; },
  create: async (data: Omit<DocumentConfig, 'id'>): Promise<DocumentConfig> => { await delay(); const item: DocumentConfig = { ...data, id: Date.now() }; _docConfigs = [..._docConfigs, item]; return item; },
  update: async (id: DocumentConfig['id'], data: Partial<DocumentConfig>): Promise<DocumentConfig | undefined> => { await delay(); _docConfigs = _docConfigs.map((d) => d.id === id ? { ...d, ...data } : d); return _docConfigs.find((d) => d.id === id); },
  remove: async (id: DocumentConfig['id']): Promise<void> => { await delay(); _docConfigs = _docConfigs.filter((d) => d.id !== id); },
};

// ── Transactions ─────────────────────────────────────────────────────────────
let _transactions: Transaction[] = [...TRANSACTIONS_DATA];

export const transactionsService = {
  getAll: async (): Promise<Transaction[]> => { await delay(); return [..._transactions]; },
  update: async (id: Transaction['id'], data: Partial<Transaction>): Promise<Transaction | undefined> => { await delay(); _transactions = _transactions.map((t) => t.id === id ? { ...t, ...data } : t); return _transactions.find((t) => t.id === id); },
};

// ── Analytics ────────────────────────────────────────────────────────────────
export const analyticsService = {
  getEngineData: async (): Promise<EngineDataPoint[]> => { await delay(); return ENGINE_DATA; },
  getDocTypeData: async (): Promise<DocTypeDataPoint[]> => { await delay(); return DOC_TYPE_DATA; },
  getLatencyData: async (): Promise<LatencyDataPoint[]> => { await delay(); return LATENCY_DATA; },
  getVolumeData: async (range: string): Promise<VolumeDataPoint[]> => { await delay(); return VOLUME_DATA[range] || VOLUME_DATA["Last 30 Days"]; },
  getDashboardVolume: async (): Promise<VolumeDataPoint[]> => { await delay(); return DASHBOARD_VOLUME; },
  getRecentTransactions: async (): Promise<Transaction[]> => { await delay(); return RECENT_TRANSACTIONS; },
};