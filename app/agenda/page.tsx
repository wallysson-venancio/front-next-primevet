import { Plus } from 'lucide-react';

const horarios = ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];

const agendamentos = [
  { hora: '08:30', animal: 'Catarina', responsavel: 'Jessica', tipo: 'Consulta', veterinario: 'Dr. Marcos', status: 'confirmado' },
  { hora: '09:00', animal: 'Rex', responsavel: 'João Pedro', tipo: 'Vacinação', veterinario: 'Dra. Ana', status: 'aguardando' },
  { hora: '10:30', animal: 'Mel', responsavel: 'Marcos', tipo: 'Retorno', veterinario: 'Dr. Marcos', status: 'confirmado' },
  { hora: '14:00', animal: 'Billy', responsavel: 'Maria', tipo: 'Exame', veterinario: 'Dra. Ana', status: 'aguardando' },
  { hora: '15:30', animal: 'Fred', responsavel: 'Doulgas', tipo: 'Consulta', veterinario: 'Dr. Marcos', status: 'confirmado' },
];

const statusColor: Record<string, string> = {
  confirmado: 'bg-green-100 text-green-700',
  aguardando: 'bg-amber-100 text-amber-700',
  cancelado: 'bg-red-100 text-red-700',
};

export default function AgendaPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200">
        <h1 className="text-xl font-semibold text-slate-800">Agenda</h1>
        <button type="button" className="flex items-center gap-1.5 text-sm text-white bg-[#1B3764] hover:bg-[#142d52] rounded px-3 py-1.5 transition-colors">
          <Plus size={14} />
          Novo agendamento
        </button>
      </div>

      <div className="p-6 flex flex-col gap-4">
        {/* Date navigation */}
        <div className="flex items-center gap-3 bg-white rounded-lg border border-slate-200 px-4 py-2.5 self-start shadow-sm">
          <button type="button" className="text-slate-500 hover:text-slate-800 px-2 py-1 rounded">‹</button>
          <span className="text-sm font-semibold text-slate-800">22 de Fevereiro de 2026 — Segunda-feira</span>
          <button type="button" className="text-slate-500 hover:text-slate-800 px-2 py-1 rounded">›</button>
        </div>

        {/* Table */}
        <div className="rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#1B3764] text-white">
              <tr>
                <th className="text-left px-4 py-3 font-semibold w-20">Hora</th>
                <th className="text-left px-4 py-3 font-semibold">Animal / Responsável</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Tipo</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Veterinário</th>
                <th className="text-left px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {agendamentos.map((a, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors cursor-pointer">
                  <td className="px-4 py-3 font-mono text-[#1B3764] font-semibold">{a.hora}</td>
                  <td className="px-4 py-3">
                    <span className="text-[#1B6FC8] font-medium">{a.animal}</span>
                    <span className="text-slate-400"> / </span>
                    <span className="text-slate-600">{a.responsavel}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 hidden md:table-cell">{a.tipo}</td>
                  <td className="px-4 py-3 text-slate-600 hidden lg:table-cell">{a.veterinario}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${statusColor[a.status]}`}>
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
