import React from "react";
import { Badge } from "@/components/ui/badge";
import { LucideIcon, Hash, AppWindow, Mail, UserCheck, FileText, Zap, Tag, ShieldCheck } from "lucide-react";

interface ReviewRowProps {
  icon: LucideIcon;
  label: string;
  value?: string;
}

interface StepReviewProps {
  profile: Record<string, unknown>;
  useCasesData: Record<string, unknown>;
  docPrefs?: Record<string, unknown>;
}

interface UseCase {
  id: string;
  name?: string;
  type?: string;
  extractionConfig?: Record<string, unknown>;
}

function ReviewRow({ icon: Icon, label, value }: ReviewRowProps) {
  if (!value) return null;
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-slate-100 last:border-0">
      <div className="w-7 h-7 rounded-md bg-indigo-50 flex items-center justify-center flex-shrink-0">
        <Icon className="w-3.5 h-3.5 text-indigo-500" />
      </div>
      <span className="text-xs text-slate-500 w-36 flex-shrink-0">{label}</span>
      <span className="text-sm text-slate-800 font-medium">{value}</span>
    </div>
  );
}

const docTypeLabels: Record<string, string> = {
  "alts-schedule": "Alts Schedule on Investment",
  "quarterly-report": "Quarterly Report",
  "annual-statement": "Annual Statement",
  "fund-summary": "Fund Summary",
};

const ingestionLabels: Record<string, string> = {
  email: "Email",
  api: "API",
  kafka: "Kafka Event",
  s3: "S3 / Storage",
};

export default function StepReview({ profile, useCasesData, docPrefs }: StepReviewProps) {
  const useCases = (useCasesData?.useCases as UseCase[]) || [];
  const approvers = (profile.approvers as string[]) || [];
  const roles = (profile.roles as string[]) || [];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-slate-800">Review & Confirm</h2>
        <p className="text-sm text-slate-500 mt-1">Please review your settings before finishing onboarding.</p>
      </div>

      {/* Profile */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">App Profile</p>
        <div className="bg-white rounded-lg border border-slate-200 px-4">
          <ReviewRow icon={Hash} label="App ID" value={profile.appId as string | undefined} />
          <ReviewRow icon={AppWindow} label="App Name" value={profile.appName as string | undefined} />
          <ReviewRow icon={Mail} label="Contact Email" value={profile.contactEmail as string | undefined} />
          {approvers.length > 0 && (
            <div className="flex items-start gap-3 py-2.5 border-b border-slate-100 last:border-0">
              <div className="w-7 h-7 rounded-md bg-indigo-50 flex items-center justify-center flex-shrink-0">
                <UserCheck className="w-3.5 h-3.5 text-indigo-500" />
              </div>
              <span className="text-xs text-slate-500 w-36 flex-shrink-0 mt-0.5">Approvers</span>
              <div className="flex flex-wrap gap-1.5">
                {approvers.map((e: string) => (
                  <Badge key={e} variant="secondary" className="text-xs">{e}</Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Roles */}
      {roles.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Roles</p>
          <div className="bg-white rounded-lg border border-slate-200 px-4">
            <div className="flex items-start gap-3 py-2.5">
              <div className="w-7 h-7 rounded-md bg-indigo-50 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
              </div>
              <span className="text-xs text-slate-500 w-36 flex-shrink-0 mt-0.5">Assigned Roles</span>
              <div className="flex flex-wrap gap-1.5">
                {roles.map((r: string) => (
                  <Badge key={r} variant="secondary" className="text-xs capitalize">{r.replace("_", " ")}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Use Cases */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Use Cases ({useCases.length})</p>
        <div className="space-y-2">
          {useCases.map((uc: UseCase) => (
            <div key={uc.id} className="bg-white rounded-lg border border-slate-200 px-4 py-3">
              <div className="flex items-center gap-2 mb-2">
                {uc.type === "extraction" ? <Zap className="w-4 h-4 text-indigo-500" /> : <Tag className="w-4 h-4 text-purple-500" />}
                <span className="text-sm font-semibold text-slate-700">{uc.name || "(unnamed)"}</span>
                <Badge variant="outline" className="text-xs capitalize">{uc.type}</Badge>
              </div>
              {uc.type === "extraction" && uc.extractionConfig && (
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-500 ml-6">
                  {!!uc.extractionConfig.engine && <span>Engine: <b className="text-slate-700">{uc.extractionConfig.engine as string}</b></span>}
                  {!!uc.extractionConfig.model && <span>Model: <b className="text-slate-700">{uc.extractionConfig.model as string}</b></span>}
                  {!!uc.extractionConfig.documentType && <span>Doc Type: <b className="text-slate-700">{docTypeLabels[uc.extractionConfig.documentType as string] || (uc.extractionConfig.documentType as string)}</b></span>}
                  {!!uc.extractionConfig.ingestion && <span>Ingestion: <b className="text-slate-700">{ingestionLabels[uc.extractionConfig.ingestion as string] || (uc.extractionConfig.ingestion as string)}</b></span>}
                </div>
              )}
            </div>
          ))}
          {useCases.length === 0 && <p className="text-xs text-slate-400 italic">No use cases configured.</p>}
        </div>
      </div>

      {/* Document Prefs */}
      {docPrefs && (
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Document Preferences</p>
          <div className="bg-white rounded-lg border border-slate-200 px-4">
            <ReviewRow icon={FileText} label="Document Type" value={docTypeLabels[docPrefs.documentType as string] || (docPrefs.documentType as string | undefined)} />
            <ReviewRow icon={FileText} label="Raw Text Model" value={docPrefs.rawTextModel as string | undefined} />
          </div>
        </div>
      )}
    </div>
  );
}
