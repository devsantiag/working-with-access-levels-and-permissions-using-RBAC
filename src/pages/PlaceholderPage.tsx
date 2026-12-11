import { ArrowLeft, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "@/components/ui/Button";

type PlaceholderPageProps = {
  title: string;
  description: string;
};

export default function PlaceholderPage({
  description,
  title,
}: PlaceholderPageProps) {
  const navigate = useNavigate();

  return (
    <section className="flex min-h-[55vh] flex-col items-center justify-center px-6 text-center">
      <span className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
        <Sparkles aria-hidden="true" size={22} />
      </span>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
        Em preparação
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
        {title}
      </h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
        {description}
      </p>
      <Button
        className="mt-6"
        onClick={() => navigate("/")}
        variant="secondary"
      >
        <ArrowLeft aria-hidden="true" size={15} />
        Voltar ao resumo
      </Button>
    </section>
  );
}
