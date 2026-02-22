'use client';

import { Bell, ChevronDown, HelpCircle, User } from 'lucide-react';

export function TopBar() {
  return (
    <header className="flex items-center justify-between h-12 px-6 bg-[#1B3764] text-white shrink-0">
      <div className="text-sm font-semibold tracking-wide hidden md:block">primevet.com.br</div>
      <div className="flex items-center gap-5 ml-auto">
        <button
          type="button"
          className="flex items-center gap-1.5 text-sm font-medium text-white/90 hover:text-white transition-colors"
        >
          <Bell size={15} />
          <span className="hidden sm:inline">Novidades</span>
        </button>
        <button
          type="button"
          className="flex items-center gap-1.5 text-sm font-medium text-white/90 hover:text-white transition-colors"
        >
          <User size={15} />
          <span className="hidden sm:inline">Dr. Marcos</span>
          <span className="text-white/50 hidden sm:inline">| Clínica PrimeVet</span>
          <ChevronDown size={13} />
        </button>
        <button
          type="button"
          className="flex items-center gap-1.5 text-sm font-medium bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded transition-colors"
        >
          <HelpCircle size={14} />
          <span>Ajuda</span>
        </button>
      </div>
    </header>
  );
}
