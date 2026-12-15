export type DemoDescription = {
  id: string;
  title: string;
  createdAt: string;
  status: "Finalizada" | "Rascunho";
  doctor: string;
  content: string;
};

export const demoDescriptions: DemoDescription[] = [
  {
    id: "1",
    title: "Mamoplastia de aumento",
    createdAt: "2024-04-20T14:30:00-03:00",
    status: "Finalizada",
    doctor: "Dr. Gabriel Almeida",
    content: `Foi realizada mamoplastia de aumento.

A prótese foi posicionada em plano subglandular, com dissecção da loja e hemostasia rigorosa.

Foi realizada irrigação com solução antisséptica.

Foi utilizada prótese de silicone.

O fechamento foi realizado em camadas.

Foi aplicado curativo com micropore.`,
  },
  {
    id: "2",
    title: "Lipoaspiração HD",
    createdAt: "2024-04-18T10:15:00-03:00",
    status: "Finalizada",
    doctor: "Dr. Gabriel Almeida",
    content: "Registro de demonstração: Lipoaspiração HD.\n\nEste conteúdo é um exemplo para conhecer a organização das descrições na plataforma.",
  },
  {
    id: "3",
    title: "Abdominoplastia",
    createdAt: "2024-04-15T16:45:00-03:00",
    status: "Rascunho",
    doctor: "Dr. Gabriel Almeida",
    content: "Rascunho de demonstração: Abdominoplastia.\n\nOs detalhes do procedimento ainda precisam ser preenchidos e revisados.",
  },
];

export function formatDescriptionDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit", month: "2-digit", year: "numeric", timeZone: "America/Fortaleza",
  }).format(new Date(value));
}

export function formatDescriptionTime(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit", minute: "2-digit", timeZone: "America/Fortaleza",
  }).format(new Date(value));
}
