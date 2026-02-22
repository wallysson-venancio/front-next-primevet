import { Plus, Search } from 'lucide-react';

const clientes = [
  { nome: 'Jessica Almeida', animais: 2, email: 'jessica@email.com', fone: '(11) 99999-0001', ultimaVisita: '12/02/2026' },
  { nome: 'Mario Santos', animais: 1, email: 'mario@email.com', fone: '(11) 99999-0002', ultimaVisita: '12/02/2026' },
  { nome: 'Maria Souza', animais: 3, email: 'maria@email.com', fone: '(11) 99999-0003', ultimaVisita: '11/02/2026' },
  { nome: 'Aline Costa', animais: 1, email: 'aline@email.com', fone: '(11) 99999-0004', ultimaVisita: '10/02/2026' },
  { nome: 'Vinicius Rocha', animais: 2, email: 'vinicius@email.com', fone: '(11) 99999-0005', ultimaVisita: '09/02/2026' },
  { nome: 'Cristiane Lima', animais: 1, email: 'cristiane@email.com', fone: '(11) 99999-0006', ultimaVisita: '08/02/2026' },
  { nome: 'Doulgas Ferreira', animais: 1, email: 'doulgas@email.com', fone: '(11) 99999-0007', ultimaVisita: '07/02/2026' },
  { nome: 'Pedro Nunes', animais: 2, email: 'pedro@email.com', fone: '(11) 99999-0008', ultimaVisita: '06/02/2026' },
];

export default function ClientesPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200">
        <h1 className="text-xl font-semibold text-slate-800">Clientes</h1>
        <button type="button" className="flex items-center gap-1.5 text-sm text-white bg-[#1B3764] hover:bg-[#142d52] rounded px-3 py-1.5 transition-colors">
          <Plus size={14} />
          Novo cliente
        </button>
      </div>

      <div className="p-6 flex flex-col gap-4">
        {/* Search bar */}
        <div className="relative max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar cliente ou animal..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3764]/30"
          />
        </div>

        {/* Table */}
        <div className="rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#1B3764] text-white">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">Responsável</th>
                <th className="text-left px-4 py-3 font-semibold">Animais</th>
                <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">E-mail</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Telefone</th>
                <th className="text-left px-4 py-3 font-semibold hidden lg:table-cell">Última visita</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {clientes.map((c, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors cursor-pointer">
                  <td className="px-4 py-3 text-[#1B6FC8] font-medium">{c.nome}</td>
                  <td className="px-4 py-3 text-slate-700">{c.animais}</td>
                  <td className="px-4 py-3 text-slate-600 hidden md:table-cell">{c.email}</td>
                  <td className="px-4 py-3 text-slate-600 hidden lg:table-cell">{c.fone}</td>
                  <td className="px-4 py-3 text-slate-500 hidden lg:table-cell">{c.ultimaVisita}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
