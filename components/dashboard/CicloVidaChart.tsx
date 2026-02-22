'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { cicloVida } from '@/lib/mock-data';

export function CicloVidaChart() {
  return (
    <div className="rounded-lg border border-[#1B3764]/20 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-white bg-[#1B3764] -mx-4 -mt-4 px-4 py-2 rounded-t-lg mb-4">
        Ciclo de vida dos clientes
      </h2>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={cicloVida} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
          <defs>
            <linearGradient id="colorAtivos" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#4CAF50" stopOpacity={0.1} />
            </linearGradient>
            <linearGradient id="colorAtencao" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
          <XAxis dataKey="mes" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 6, border: '1px solid #E2E8F0' }} />
          <Legend iconType="square" iconSize={10} wrapperStyle={{ fontSize: 11 }} />
          <Area type="monotone" dataKey="ativos" name="Clientes ativos" stroke="#4CAF50" fill="url(#colorAtivos)" strokeWidth={2} />
          <Area type="monotone" dataKey="atencao" name="Necessitam de atenção" stroke="#F59E0B" fill="url(#colorAtencao)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
