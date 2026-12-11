export type LeadStatus =
  | "Novo"
  | "Qualificado"
  | "Proposta enviada"
  | "Em negociação";

export type RecentLead = {
  name: string;
  company: string;
  email: string;
  status: LeadStatus;
  avatarColor: string;
  lastContact: string;
};
