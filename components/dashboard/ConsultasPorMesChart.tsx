'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { consultasPorMes } from '@/lib/mock-data';

export function ConsultasPorMesChart() {
  return (
    <div className="rounded-lg border border-[#1B3764]/20 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-white bg-[#1B3764] -mx-4 -mt-4 px-4 py-2 rounded-t-lg mb-4">
        Consultas por mês
      </h2>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={consultasPorMes} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
          <XAxis dataKey="mes" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 6, border: '1px solid #E2E8F0' }}
            formatter={(value) => [value, 'Consultas']}
          />
          <Bar dataKey="total" fill="#C084FC" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
