/* ─── Mock data for PrimeVet dashboard ─── */

export const animaisPorMes = [
  { mes: 'Set-25', total: 290 },
  { mes: 'Out-25', total: 340 },
  { mes: 'Nov-25', total: 310 },
  { mes: 'Dez-25', total: 330 },
  { mes: 'Jan-26', total: 350 },
  { mes: 'Fev-26', total: 130 },
];

export const consultasPorMes = [
  { mes: 'Set-25', total: 590 },
  { mes: 'Out-25', total: 620 },
  { mes: 'Nov-25', total: 600 },
  { mes: 'Dez-25', total: 640 },
  { mes: 'Jan-26', total: 660 },
  { mes: 'Fev-26', total: 290 },
];

export const cicloVida = [
  { mes: 'Set-24', ativos: 5100, atencao: 1200 },
  { mes: 'Dez-24', ativos: 5500, atencao: 1600 },
  { mes: 'Mar-25', ativos: 5800, atencao: 1700 },
  { mes: 'Jun-25', ativos: 6200, atencao: 1800 },
  { mes: 'Set-25', ativos: 6400, atencao: 1900 },
  { mes: 'Dez-25', ativos: 6600, atencao: 2000 },
];

export const animaisPorAno = [
  { ano: '2023', total: 1200 },
  { ano: '2024', total: 3800 },
  { ano: '2025', total: 4200 },
  { ano: '2026', total: 800 },
];

export const ultimosAtendimentos = [
  { animal: 'Catarina', responsavel: 'Jessica', horario: '12/02 12:52' },
  { animal: 'Lana', responsavel: 'Mario', horario: '12/02 12:51' },
  { animal: 'Maxwell', responsavel: 'Maria', horario: '12/02 12:51' },
  { animal: 'Amora', responsavel: 'Aline', horario: '12/02 12:50' },
  { animal: 'Ava', responsavel: 'Vinicius', horario: '12/02 12:49' },
  { animal: 'Obama', responsavel: 'Cristiane', horario: '12/02 12:47' },
];

export const ultimosAnimais = [
  { animal: 'Fred', responsavel: 'Doulgas', horario: '12/02 11:59' },
  { animal: 'Eduardo', responsavel: 'Pedro', horario: '12/02 08:38' },
  { animal: 'Billy', responsavel: 'Maria', horario: '12/02 06:09' },
  { animal: 'Mel', responsavel: 'Marcos', horario: '12/02 05:59' },
  { animal: 'Spaike', responsavel: 'nílcineia', horario: '12/02 03:09' },
  { animal: 'Catarina', responsavel: 'Jessica', horario: '11/02 22:19' },
];

export const kpiCards = [
  { label: 'Animais', value: '9.898', color: 'bg-[#1B3764]', icon: 'paw' },
  { label: 'Responsáveis', value: '8.229', color: 'bg-purple-600', icon: 'users' },
  { label: 'Venda Liq./mês', value: 'R$ 169 mil', color: 'bg-sky-500', icon: 'cart' },
  { label: 'Débitos/clientes', value: 'R$ 45 mil', color: 'bg-red-500', icon: 'money' },
  { label: 'Descontos/mês', value: '31,2%', color: 'bg-amber-500', icon: 'percent' },
  { label: 'Ticket médio/mês', value: 'R$ 240', color: 'bg-blue-600', icon: 'ticket' },
  { label: 'Média espera', value: '01:09:38', color: 'bg-slate-700', icon: 'clock' },
  { label: 'Média atendimento', value: '00:24:56', color: 'bg-slate-700', icon: 'clock' },
  { label: 'Armazenamento', value: '58.39 GB', color: 'bg-slate-600', icon: 'cloud' },
];

export const navItems = [
  { href: '/', label: 'Painel de controle', icon: 'dashboard' },
  { href: '/atendimento', label: 'Atendimento clínico', icon: 'stethoscope' },
  { href: '/clientes', label: 'Clientes', icon: 'users' },
  { href: '/agenda', label: 'Agenda', icon: 'calendar', hasChildren: true },
  { href: '/vendas', label: 'Vendas', icon: 'cart', hasChildren: true },
  { href: '/internacao', label: 'Internação', icon: 'bed' },
  { href: '/estoque', label: 'Estoque e serviços', icon: 'box', hasChildren: true },
  { href: '/financeiro', label: 'Financeiro', icon: 'dollar', hasChildren: true },
  { href: '/configuracao', label: 'Configuração', icon: 'settings', hasChildren: true },
];
