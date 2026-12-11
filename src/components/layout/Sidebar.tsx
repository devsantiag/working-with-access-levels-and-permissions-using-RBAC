import {
  Activity,
  Building2,
  ChartNoAxesCombined,
  CircleHelp,
  LayoutDashboard,
  Settings2,
  UsersRound,
  Workflow,
  X,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import type { NavigationItem } from "@/types/navigation";
import { cn } from "@/utils/cn";
import Avatar from "@/components/ui/Avatar";

const primaryNavigation: NavigationItem[] = [
  { label: "Visão geral", to: "/", icon: LayoutDashboard },
  { label: "Contatos", to: "/contacts", icon: UsersRound },
  { label: "Empresas", to: "/companies", icon: Building2 },
  { label: "Oportunidades", to: "/deals", icon: Workflow },
  { label: "Atividades", to: "/activities", icon: Activity },
];

const secondaryNavigation: NavigationItem[] = [
  { label: "Relatórios", to: "/reports", icon: ChartNoAxesCombined },
  { label: "Configurações", to: "/settings", icon: Settings2 },
];

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

function NavigationLinks({
  items,
  onNavigate,
}: {
  items: NavigationItem[];
  onNavigate: () => void;
}) {
  return (
    <nav className="space-y-1">
      {items.map(({ icon: Icon, label, to }) => (
        <NavLink
          key={to}
          className={({ isActive }) =>
            cn(
              "group flex min-h-10 items-center gap-3 rounded-xl px-3 text-[13px] font-medium transition-colors",
              isActive
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-900",
            )
          }
          end={to === "/"}
          onClick={onNavigate}
          to={to}
        >
          <Icon aria-hidden="true" size={17} strokeWidth={1.8} />
          <span>{label}</span>
          {label === "Contatos" && (
            <span className="ml-auto rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 group-hover:bg-white">
              24
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <aside
      aria-label="Navegação principal"
      className={cn(
        "fixed inset-y-0 left-0 z-40 flex w-[272px] flex-col border-r border-slate-200/80 bg-white transition-transform duration-200 lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full",
      )}
    >
      <div className="flex h-[72px] items-center justify-between border-b border-slate-100 px-5">
        <Link
          aria-label="Acme CRM — página inicial"
          className="flex items-center gap-2.5"
          to="/"
        >
          <span className="flex size-8 items-center justify-center rounded-[10px] bg-indigo-600 text-white shadow-sm shadow-indigo-600/20">
            <Workflow aria-hidden="true" size={18} strokeWidth={2.2} />
          </span>
          <span className="text-[15px] font-bold tracking-tight text-slate-900">
            acme<span className="font-medium text-slate-400">.crm</span>
          </span>
        </Link>
        <button
          aria-label="Fechar menu"
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"
          onClick={onClose}
          type="button"
        >
          <X aria-hidden="true" size={18} />
        </button>
      </div>

      <div className="border-b border-slate-100 p-4">
        <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 p-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-violet-100 text-xs font-bold text-violet-700">
            N
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-slate-800">
              Northstar Studio
            </p>
            <p className="mt-0.5 text-[10px] text-slate-400">Plano Enterprise</p>
          </div>
          <span aria-hidden="true" className="text-slate-400">
            ···
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
          Workspace
        </p>
        <NavigationLinks items={primaryNavigation} onNavigate={onClose} />

        <p className="mb-2 mt-8 px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
          Preferências
        </p>
        <NavigationLinks items={secondaryNavigation} onNavigate={onClose} />
      </div>

      <div className="border-t border-slate-100 p-3">
        <NavLink
          className={({ isActive }) =>
            cn(
              "mb-2 flex min-h-9 items-center gap-2 rounded-lg px-3 text-xs font-medium transition-colors",
              isActive
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-900",
            )
          }
          onClick={onClose}
          to="/help"
        >
          <CircleHelp aria-hidden="true" size={15} />
          Central de ajuda
        </NavLink>
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <Avatar
            colorClassName="bg-sky-100 text-sky-700"
            name="Marina Costa"
            size="md"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-slate-800">
              Marina Costa
            </p>
            <p className="truncate text-[10px] text-slate-400">
              marina@northstar.studio
            </p>
          </div>
          <span className="size-2 rounded-full bg-emerald-500" />
        </div>
      </div>
    </aside>
  );
}
