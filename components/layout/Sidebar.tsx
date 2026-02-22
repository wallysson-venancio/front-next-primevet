'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart2,
  Box,
  Calendar,
  ChevronRight,
  Clock,
  DollarSign,
  Home,
  Settings,
  ShoppingCart,
  Stethoscope,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Painel de controle', icon: Home },
  { href: '/atendimento', label: 'Atendimento clínico', icon: Stethoscope },
  { href: '/clientes', label: 'Clientes', icon: Users },
  { href: '/agenda', label: 'Agenda', icon: Calendar, expandable: true },
  { href: '/vendas', label: 'Vendas', icon: ShoppingCart, expandable: true },
  { href: '/internacao', label: 'Internação', icon: Clock },
  { href: '/estoque', label: 'Estoque e serviços', icon: Box, expandable: true },
  { href: '/financeiro', label: 'Financeiro', icon: DollarSign, expandable: true },
  { href: '/configuracao', label: 'Configuração', icon: Settings, expandable: true },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex flex-col w-52 shrink-0 min-h-screen bg-white border-r border-slate-200">
      {/* Logo */}
      <div className="flex items-center justify-center px-4 py-5 border-b border-slate-100">
        <Image src="/logo.svg" alt="PrimeVet" width={148} height={44} priority />
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-2 overflow-y-auto">
        <ul className="space-y-0.5">
          {navItems.map(({ href, label, icon: Icon, expandable }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    'flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[#1B3764] text-white'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  )}
                >
                  <Icon size={16} className="shrink-0" />
                  <span className="flex-1 truncate">{label}</span>
                  {expandable && (
                    <ChevronRight size={14} className={cn('shrink-0', isActive ? 'text-white/70' : 'text-slate-400')} />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer info */}
      <div className="px-4 py-3 border-t border-slate-100 text-xs text-slate-400">
        PrimeVet v1.0.0
      </div>
    </aside>
  );
}
