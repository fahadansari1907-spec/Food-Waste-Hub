import { ExternalLink, Globe } from 'lucide-react';
import { usePreferences } from '../contexts/PreferencesContext';
import type { GroundingSource } from '../types/hub';

export function GroundedSourcesList({
  summary,
  sources,
  title,
}: {
  summary?: string;
  sources?: GroundingSource[];
  title: string;
}) {
  const { t } = usePreferences();

  if (!summary && (!sources || sources.length === 0)) return null;

  return (
    <div className="p-5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl space-y-3">
      <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
        <Globe size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
        <h4 className="text-sm font-bold">{title}</h4>
      </div>
      {summary && (
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
          {summary}
        </p>
      )}
      {sources && sources.length > 0 && (
        <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1.5">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t.common.verifiedSources}
          </p>
          <ul className="space-y-1">
            {sources.map((src, idx) => (
              <li key={idx}>
                <a
                  href={src.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline break-all"
                >
                  <ExternalLink size={12} className="shrink-0" />
                  <span>{src.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
