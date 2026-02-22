import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface KpiCardProps {
  label: string;
  value: string;
  color: string;
  suffix?: string;
  icon?: ReactNode;
}

export function KpiCard({ label, value, color, suffix, icon }: KpiCardProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between rounded-lg px-4 py-3 text-white shadow-sm',
        color
      )}
    >
      <div className="flex flex-col gap-0.5">
        <span className="text-xl font-bold leading-none tracking-tight">{value}</span>
        {suffix && <span className="text-xs text-white/70">{suffix}</span>}
        <span className="text-xs font-medium text-white/80 mt-0.5">{label}</span>
      </div>
      {icon && <div className="text-white/60">{icon}</div>}
    </div>
  );
}
