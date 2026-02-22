import { Settings } from 'lucide-react';
import { AnimaisPorAnoChart } from '@/components/dashboard/AnimaisPorAnoChart';
import { AnimaisPorMesChart } from '@/components/dashboard/AnimaisPorMesChart';
import { CicloVidaChart } from '@/components/dashboard/CicloVidaChart';
import { ConsultasPorMesChart } from '@/components/dashboard/ConsultasPorMesChart';
import { KpiPanel } from '@/components/dashboard/KpiPanel';
import { UltimosAnimais } from '@/components/dashboard/UltimosAnimais';
import { UltimosAtendimentos } from '@/components/dashboard/UltimosAtendimentos';

export default function DashboardPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200">
        <h1 className="text-xl font-semibold text-slate-800">Painel de controle</h1>
        <button type="button" className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900 border border-slate-300 rounded px-3 py-1.5 transition-colors">
          <Settings size={14} />
          Configurar
        </button>
      </div>
      <div className="flex gap-0 px-6 bg-white border-b border-slate-200">
        {['Principal', 'Financeiro'].map((tab, i) => (
          <button key={tab} type="button" className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${i === 0 ? 'border-[#1B3764] text-[#1B3764]' : 'border-transparent text-slate-500 hover:text-slate-700'}`}>
            {i === 1 ? '$ ' : ''}{tab}
          </button>
        ))}
      </div>
      <div className="flex flex-1 gap-4 p-4 overflow-auto">
        <div className="flex-1 min-w-0 grid grid-cols-1 lg:grid-cols-2 gap-4 content-start">
          <AnimaisPorMesChart />
          <UltimosAtendimentos />
          <ConsultasPorMesChart />
          <UltimosAnimais />
          <CicloVidaChart />
          <AnimaisPorAnoChart />
        </div>
        <KpiPanel />
      </div>
    </div>
  );
}
