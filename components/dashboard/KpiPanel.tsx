import {
  Calendar,
  Cloud,
  Clock,
  DollarSign,
  Percent,
  PawPrint,
  Settings,
  ShoppingCart,
  Star,
  Users,
} from 'lucide-react';
import { KpiCard } from '@/components/ui/KpiCard';

const icons: Record<string, React.ReactNode> = {
  paw: <PawPrint size={22} />,
  users: <Users size={22} />,
  cart: <ShoppingCart size={22} />,
  money: <DollarSign size={22} />,
  percent: <Percent size={22} />,
  ticket: <Star size={22} />,
  clock: <Clock size={22} />,
  cloud: <Cloud size={22} />,
};

const cards = [
  { label: 'Animais', value: '9.898', color: 'bg-[#1B3764]', icon: 'paw' },
  { label: 'Responsáveis', value: '8.229', color: 'bg-purple-600', icon: 'users' },
  { label: 'Venda Liq./mês', value: 'R$ 169 mil', color: 'bg-sky-500', icon: 'cart' },
  { label: 'Débitos/clientes', value: 'R$ 45 mil', color: 'bg-red-500', icon: 'money' },
  { label: 'Descontos/mês', value: '31,2%', color: 'bg-amber-500', icon: 'percent' },
  { label: 'Ticket médio/mês', value: 'R$ 240', color: 'bg-blue-600', icon: 'ticket' },
  { label: 'Média espera', value: '01:09:38', color: 'bg-slate-700', icon: 'clock' },
  { label: 'Média atendimento', value: '00:24:56', color: 'bg-slate-600', icon: 'clock' },
  { label: 'Armazenamento', value: '58.39 GB', color: 'bg-slate-500', icon: 'cloud' },
];

export function KpiPanel() {
  return (
    <aside className="flex flex-col gap-2 w-44 shrink-0">
      {cards.map((card) => (
        <KpiCard key={card.label} {...card} icon={icons[card.icon]} />
      ))}
    </aside>
  );
}
