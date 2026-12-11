import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  Plus,
  Target,
  UsersRound,
  Wallet,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import ActivityChart from "@/components/shared/ActivityChart";
import MetricCard from "@/components/shared/MetricCard";
import Avatar from "@/components/ui/Avatar";
import Badge, { type BadgeVariant } from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import type { LeadStatus, RecentLead } from "@/types/dashboard";
import { formatLongDate } from "@/utils/format";

const metrics = [
  {
    label: "Contatos ativos",
    value: "2.840",
    change: "12,8%",
    comparison: "vs. mês passado",
    icon: UsersRound,
    iconClassName: "bg-indigo-50 text-indigo-600",
  },
  {
    label: "Empresas",
    value: "486",
    change: "8,2%",
    comparison: "vs. mês passado",
    icon: Building2,
    iconClassName: "bg-sky-50 text-sky-600",
  },
  {
    label: "Oportunidades",
    value: "R$ 184,5 mil",
    change: "5,4%",
    comparison: "vs. mês passado",
    icon: Target,
    iconClassName: "bg-violet-50 text-violet-600",
  },
  {
    label: "Receita fechada",
    value: "R$ 42.800",
    change: "2,1%",
    comparison: "vs. mês passado",
    icon: Wallet,
    iconClassName: "bg-emerald-50 text-emerald-600",
    isPositive: false,
  },
] as const;

const leads: RecentLead[] = [
  {
    name: "Ana Souza",
    company: "Vercel",
    email: "ana.souza@vercel.com",
    status: "Qualificado",
    avatarColor: "bg-rose-100 text-rose-700",
    lastContact: "há 12 min",
  },
  {
    name: "Pedro Martins",
    company: "Linear",
    email: "pedro@linear.app",
    status: "Proposta enviada",
    avatarColor: "bg-blue-100 text-blue-700",
    lastContact: "há 48 min",
  },
  {
    name: "Camila Rocha",
    company: "Notion",
    email: "camila.rocha@notion.so",
    status: "Em negociação",
    avatarColor: "bg-amber-100 text-amber-700",
    lastContact: "há 2 horas",
  },
  {
    name: "Lucas Ferreira",
    company: "Figma",
    email: "lucas@figma.com",
    status: "Novo",
    avatarColor: "bg-emerald-100 text-emerald-700",
    lastContact: "há 3 horas",
  },
];

const statusVariants: Record<LeadStatus, BadgeVariant> = {
  Novo: "neutral",
  Qualificado: "success",
  "Proposta enviada": "info",
  "Em negociação": "warning",
};

function RecentLeads() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.02]">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Contatos recentes
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Acompanhe as últimas interações
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/60 text-[10px] font-semibold uppercase tracking-[0.08em] text-slate-400">
              <th className="px-6 py-3">Contato</th>
              <th className="px-4 py-3">Empresa</th>
              <th className="px-4 py-3">Etapa</th>
              <th className="px-6 py-3 text-right">Último contato</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {leads.map((lead) => (
              <tr className="transition-colors hover:bg-slate-50/70" key={lead.email}>
                <td className="px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar
                      colorClassName={lead.avatarColor}
                      name={lead.name}
                      size="sm"
                    />
                    <div>
                      <p className="text-xs font-semibold text-slate-800">
                        {lead.name}
                      </p>
                      <p className="mt-0.5 text-[10px] text-slate-400">
                        {lead.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-xs font-medium text-slate-600">
                  {lead.company}
                </td>
                <td className="px-4 py-3.5">
                  <Badge variant={statusVariants[lead.status]}>{lead.status}</Badge>
                </td>
                <td className="px-6 py-3.5 text-right text-[11px] text-slate-400">
                  {lead.lastContact}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Link
        className="block w-full border-t border-slate-100 py-3 text-center text-xs font-semibold text-indigo-600 transition hover:bg-indigo-50/50"
        to="/contacts"
      >
        Ver todos os contatos
      </Link>
    </section>
  );
}

function PipelineSummary() {
  const stages = [
    { label: "Prospecção", amount: "R$ 68.400", width: "w-[78%]", color: "bg-indigo-500" },
    { label: "Qualificação", amount: "R$ 52.100", width: "w-[60%]", color: "bg-violet-500" },
    { label: "Proposta", amount: "R$ 39.800", width: "w-[45%]", color: "bg-sky-500" },
    { label: "Negociação", amount: "R$ 24.200", width: "w-[28%]", color: "bg-emerald-500" },
  ];

  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Pipeline de vendas
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Oportunidades por etapa
          </p>
        </div>
        <span className="rounded-lg bg-indigo-50 px-2 py-1 text-[10px] font-semibold text-indigo-600">
          32 abertas
        </span>
      </div>
      <div className="mt-6 space-y-4">
        {stages.map((stage) => (
          <div key={stage.label}>
            <div className="mb-2 flex items-center justify-between gap-2 text-[11px]">
              <span className="font-medium text-slate-600">{stage.label}</span>
              <span className="font-semibold text-slate-800">{stage.amount}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${stage.color} ${stage.width}`}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs text-slate-500">Valor total</span>
        <span className="text-sm font-semibold text-slate-900">R$ 184.500</span>
      </div>
    </section>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs capitalize text-slate-400">
            <CalendarDays aria-hidden="true" size={14} />
            <span>{formatLongDate(new Date())}</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-[28px]">
            Bom dia, Marina <span aria-hidden="true">✦</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Aqui está o resumo da sua operação hoje.
          </p>
        </div>
        <Button onClick={() => navigate("/contacts")}>
          <Plus aria-hidden="true" size={16} />
          Novo contato
        </Button>
      </div>

      <section
        aria-label="Indicadores principais"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.9fr)]">
        <ActivityChart />
        <PipelineSummary />
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.9fr)]">
        <RecentLeads />
        <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Próximas atividades
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Sua agenda para hoje
              </p>
            </div>
            <span className="rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-500">
              3 hoje
            </span>
          </div>
          <div className="mt-5 space-y-4">
            <div className="flex gap-3">
              <span className="mt-1 h-9 w-0.5 shrink-0 rounded-full bg-indigo-400" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-800">
                  Apresentação de proposta
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Vercel · Ana Souza
                </p>
                <p className="mt-2 text-[10px] font-medium text-indigo-600">
                  10:30 — 11:00
                </p>
              </div>
              <Avatar
                colorClassName="bg-rose-100 text-rose-700"
                name="Ana Souza"
                size="sm"
              />
            </div>
            <div className="flex gap-3 border-t border-slate-100 pt-4">
              <span className="mt-1 h-9 w-0.5 shrink-0 rounded-full bg-sky-400" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-slate-800">
                  Follow-up comercial
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Figma · Lucas Ferreira
                </p>
                <p className="mt-2 text-[10px] font-medium text-sky-600">
                  14:00 — 14:30
                </p>
              </div>
              <Avatar
                colorClassName="bg-emerald-100 text-emerald-700"
                name="Lucas Ferreira"
                size="sm"
              />
            </div>
          </div>
          <Link
            className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-700"
            to="/activities"
          >
            Ver agenda
            <ArrowUpRight aria-hidden="true" size={13} />
          </Link>
        </section>
      </section>
    </div>
  );
}
