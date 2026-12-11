import { Bell, ChevronRight, Menu, Search } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";

const pageNames: Record<string, string> = {
  "/": "Visão geral",
  "/activities": "Atividades",
  "/companies": "Empresas",
  "/contacts": "Contatos",
  "/deals": "Oportunidades",
  "/help": "Central de ajuda",
  "/notifications": "Notificações",
  "/reports": "Relatórios",
  "/settings": "Configurações",
};

type TopbarProps = {
  onMenuClick: () => void;
};

export default function Topbar({ onMenuClick }: TopbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const pageName = pageNames[location.pathname] ?? "Página não encontrada";

  return (
    <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-10">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          aria-label="Abrir menu"
          className="lg:hidden"
          onClick={onMenuClick}
          size="sm"
          variant="ghost"
        >
          <Menu aria-hidden="true" size={19} />
        </Button>
        <div className="hidden items-center gap-2 text-xs text-slate-400 sm:flex">
          <span>Workspace</span>
          <ChevronRight aria-hidden="true" size={13} />
        </div>
        <h1 className="truncate text-sm font-semibold text-slate-800">
          {pageName}
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <label className="hidden h-9 w-56 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-slate-400 transition focus-within:border-indigo-300 focus-within:bg-white focus-within:ring-2 focus-within:ring-indigo-100 md:flex">
          <Search aria-hidden="true" size={15} />
          <input
            aria-label="Buscar no CRM"
            className="min-w-0 flex-1 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
            placeholder="Buscar..."
            type="search"
          />
          <kbd className="rounded border border-slate-200 bg-white px-1 py-0.5 text-[9px] text-slate-400">
            /
          </kbd>
        </label>
        <Button
          aria-label="Ver notificações"
          onClick={() => navigate("/notifications")}
          size="sm"
          variant="ghost"
        >
          <span className="relative">
            <Bell aria-hidden="true" size={18} />
            <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full border-2 border-white bg-rose-500" />
          </span>
        </Button>
        <span className="mx-1 hidden h-6 w-px bg-slate-200 sm:block" />
        <button
          aria-label="Abrir perfil de Marina Costa"
          className="rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          onClick={() => navigate("/settings")}
          type="button"
        >
          <Avatar
            colorClassName="bg-sky-100 text-sky-700"
            name="Marina Costa"
            size="sm"
          />
        </button>
      </div>
    </header>
  );
}
