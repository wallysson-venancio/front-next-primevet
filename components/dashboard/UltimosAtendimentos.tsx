import { ultimosAtendimentos } from '@/lib/mock-data';

export function UltimosAtendimentos() {
  return (
    <div className="rounded-lg border border-[#1B3764]/20 bg-white shadow-sm overflow-hidden">
      <h2 className="text-sm font-semibold text-white bg-[#1B3764] px-4 py-2">
        Últimos atendimentos (24h)
      </h2>
      <ul className="divide-y divide-slate-100">
        {ultimosAtendimentos.map((item, i) => (
          <li key={i} className="flex items-center justify-between px-4 py-2.5 hover:bg-slate-50 transition-colors">
            <span className="text-sm text-[#1B6FC8] hover:underline cursor-pointer font-medium">
              {item.animal} / {item.responsavel}
            </span>
            <span className="text-xs text-slate-500 shrink-0">{item.horario}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
