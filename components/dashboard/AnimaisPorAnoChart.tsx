'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { animaisPorAno } from '@/lib/mock-data';

export function AnimaisPorAnoChart() {
  return (
    <div className="rounded-lg border border-[#1B3764]/20 bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-white bg-[#1B3764] -mx-4 -mt-4 px-4 py-2 rounded-t-lg mb-4">
        Animais por ano
      </h2>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={animaisPorAno} margin={{ top: 4, right: 8, bottom: 0, left: -16 }}>
          <defs>
            <linearGradient id="colorAno" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#C084FC" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#C084FC" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
          <XAxis dataKey="ano" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 6, border: '1px solid #E2E8F0' }}
            formatter={(value) => [value, 'Animais']} />
          <Area type="monotone" dataKey="total" stroke="#C084FC" fill="url(#colorAno)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
