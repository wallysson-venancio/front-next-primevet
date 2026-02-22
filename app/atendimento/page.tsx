import { Stethoscope } from 'lucide-react';

const fila = [
  { animal: 'Catarina', responsavel: 'Jessica', hora: '08:30', status: 'Em atendimento', veterinario: 'Dr. Marcos', tipo: 'Consulta' },
  { animal: 'Rex', responsavel: 'João Pedro', hora: '09:00', status: 'Aguardando', veterinario: 'Dra. Ana', tipo: 'Vacinação' },
  { animal: 'Mel', responsavel: 'Marcos', hora: '10:30', status: 'Aguardando', veterinario: 'Dr. Marcos', tipo: 'Retorno' },
];

const statusColor: Record<string, string> = {
  'Em atendimento': 'bg-blue-100 text-blue-700',
  'Aguardando': 'bg-amber-100 text-amber-700',
  'Finalizado': 'bg-green-100 text-green-700',
};

export default function AtendimentoPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-6 py-3 bg-white border-b border-slate-200">
        <Stethoscope size={18} className="text-[#1B3764]" />
        <h1 className="text-xl font-semibold text-slate-800">Atendimento Clínico</h1>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fila de espera */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-slate-700">Fila de atendimento</h2>
          <div className="rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#1B3764] text-white">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold">Animal / Responsável</th>
                  <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Hora</th>
                  <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Tipo</th>
                  <th className="text-left px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {fila.map((item, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors cursor-pointer">
                    <td className="px-4 py-3">
                      <span className="text-[#1B6FC8] font-medium">{item.animal}</span>
                      <span className="text-slate-400"> / </span>
                      <span className="text-slate-600">{item.responsavel}</span>
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-600 hidden md:table-cell">{item.hora}</td>
                    <td className="px-4 py-3 text-slate-600 hidden md:table-cell">{item.tipo}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${statusColor[item.status]}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Resumo do dia */}
        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-slate-700">Resumo do dia</h2>
          {[
            { label: 'Atendimentos realizados', value: '12', color: 'bg-green-50 border-green-200 text-green-700' },
            { label: 'Em atendimento', value: '1', color: 'bg-blue-50 border-blue-200 text-blue-700' },
            { label: 'Aguardando', value: '2', color: 'bg-amber-50 border-amber-200 text-amber-700' },
            { label: 'Cancelados', value: '0', color: 'bg-red-50 border-red-200 text-red-700' },
          ].map((item) => (
            <div key={item.label} className={`rounded-lg border p-4 flex items-center justify-between ${item.color}`}>
              <span className="text-sm font-medium">{item.label}</span>
              <span className="text-2xl font-bold">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
