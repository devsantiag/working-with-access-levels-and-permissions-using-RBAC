const chartLines = [
  { y: 30, label: "R$ 40 mil" },
  { y: 76, label: "R$ 30 mil" },
  { y: 122, label: "R$ 20 mil" },
  { y: 168, label: "R$ 10 mil" },
];

export default function ActivityChart() {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Desempenho de vendas
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Receita gerada ao longo do tempo
          </p>
        </div>
        <span className="inline-flex min-h-8 items-center rounded-lg border border-slate-200 px-2.5 text-xs font-medium text-slate-600">
          Últimos 7 meses
        </span>
      </div>

      <div className="mt-6">
        <div className="flex">
          <div
            aria-hidden="true"
            className="flex w-[4.5rem] shrink-0 flex-col justify-between pb-8 text-[10px] text-slate-400"
          >
            {chartLines.map((line) => (
              <span key={line.label}>{line.label}</span>
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <svg
              aria-label="Gráfico de receita mensal crescente de janeiro a julho"
              className="h-52 w-full overflow-visible"
              preserveAspectRatio="none"
              role="img"
              viewBox="0 0 600 190"
            >
              <defs>
                <linearGradient id="revenue-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity=".18" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
              </defs>
              {chartLines.map((line) => (
                <line
                  key={line.label}
                  stroke="#e9edf4"
                  strokeDasharray="4 5"
                  x1="0"
                  x2="600"
                  y1={line.y}
                  y2={line.y}
                />
              ))}
              <path
                d="M0 148 C35 136 48 141 75 126 S127 132 150 112 S202 118 225 96 S276 109 300 82 S354 93 375 67 S425 78 450 56 S503 65 525 38 S575 48 600 18 L600 180 L0 180 Z"
                fill="url(#revenue-fill)"
              />
              <path
                d="M0 148 C35 136 48 141 75 126 S127 132 150 112 S202 118 225 96 S276 109 300 82 S354 93 375 67 S425 78 450 56 S503 65 525 38 S575 48 600 18"
                fill="none"
                stroke="#6366f1"
                strokeLinecap="round"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx="600"
                cy="18"
                fill="#fff"
                r="5"
                stroke="#6366f1"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div className="mt-1 flex justify-between text-[10px] text-slate-400">
              <span>Jan</span>
              <span>Fev</span>
              <span>Mar</span>
              <span>Abr</span>
              <span>Mai</span>
              <span>Jun</span>
              <span>Jul</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
