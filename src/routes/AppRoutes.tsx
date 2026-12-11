import { Route, Routes } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import DashboardPage from "@/pages/DashboardPage";
import PlaceholderPage from "@/pages/PlaceholderPage";

const placeholderPages = [
  {
    path: "contacts",
    title: "Contatos",
    description:
      "Centralize as informações e o histórico de relacionamento com seus contatos.",
  },
  {
    path: "companies",
    title: "Empresas",
    description:
      "Organize contas, acompanhe relacionamentos e mantenha os dados das empresas em um só lugar.",
  },
  {
    path: "deals",
    title: "Oportunidades",
    description:
      "Visualize seu processo comercial e acompanhe as oportunidades em cada etapa.",
  },
  {
    path: "activities",
    title: "Atividades",
    description:
      "Planeje reuniões, tarefas e os próximos passos de cada relacionamento.",
  },
  {
    path: "reports",
    title: "Relatórios",
    description:
      "Acompanhe indicadores e transforme os dados da operação em decisões.",
  },
  {
    path: "settings",
    title: "Configurações",
    description:
      "As preferências do workspace estarão disponíveis nesta área.",
  },
  {
    path: "help",
    title: "Central de ajuda",
    description:
      "Encontre orientações para configurar e aproveitar melhor o seu CRM.",
  },
  {
    path: "notifications",
    title: "Notificações",
    description:
      "As atualizações importantes do seu workspace aparecerão nesta área.",
  },
];

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        {placeholderPages.map((page) => (
          <Route
            element={
              <PlaceholderPage
                description={page.description}
                title={page.title}
              />
            }
            key={page.path}
            path={page.path}
          />
        ))}
        <Route
          element={
            <PlaceholderPage
              description="O endereço solicitado não corresponde a uma área disponível."
              title="Página não encontrada"
            />
          }
          path="*"
        />
      </Route>
    </Routes>
  );
}
