export type DocumentMetadata = {
  patientName: string;
  recordNumber: string;
  surgeryDate: string;
  surgeryTime: string;
  hospital: string;
  surgeonName: string;
  surgeonCrm: string;
  anesthesia: string;
  team: string;
  indication: string;
};

export type SurgicalDocument = {
  id: string;
  title: string;
  status: "Rascunho" | "Finalizada";
  createdAt: string | null;
  metadata: DocumentMetadata;
  content: string;
  observations: string;
};

export const emptyDocumentMetadata: DocumentMetadata = {
  patientName: "",
  recordNumber: "",
  surgeryDate: "",
  surgeryTime: "",
  hospital: "",
  surgeonName: "Dr. Gabriel Almeida",
  surgeonCrm: "",
  anesthesia: "",
  team: "",
  indication: "",
};

export function displayDocumentValue(value: string) {
  return value.trim() || "Não informado";
}

export function documentReference(document: SurgicalDocument) {
  if (document.id === "preview") return "PRÉVIA";
  return `PD-${document.id.length < 4 ? document.id.padStart(3, "0") : document.id.slice(0, 8).toUpperCase()}`;
}

export function documentCreatedAt(value: string | null) {
  if (!value || Number.isNaN(Date.parse(value))) return "Em elaboração";
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short", timeStyle: "short", timeZone: "America/Fortaleza",
  }).format(new Date(value));
}

export function documentFields(document: SurgicalDocument) {
  const data = document.metadata;
  const date = /^\d{4}-\d{2}-\d{2}$/.test(data.surgeryDate)
    ? data.surgeryDate.split("-").reverse().join("/") : "";
  return [
    ["Paciente", data.patientName],
    ["Prontuário / identificação", data.recordNumber],
    ["Data da cirurgia", date],
    ["Horário", data.surgeryTime],
    ["Hospital / clínica", data.hospital],
    ["Médico responsável", data.surgeonName],
    ["CRM / UF", data.surgeonCrm],
    ["Anestesia", data.anesthesia],
    ["Equipe / auxiliares", data.team],
    ["Diagnóstico / indicação", data.indication],
  ].map(([label, value]) => ({ label, value: displayDocumentValue(value) }));
}

export function documentPlainText(document: SurgicalDocument) {
  return [
    "PLASTIDOC | DESCRIÇÃO CIRÚRGICA",
    document.title,
    `Referência: ${documentReference(document)} | Status: ${document.status}`,
    `Registro: ${documentCreatedAt(document.createdAt)}`,
    "",
    ...documentFields(document).map(({ label, value }) => `${label}: ${value}`),
    "",
    "DESCRIÇÃO DO PROCEDIMENTO",
    document.content.trim() || "Descrição ainda não preenchida.",
    "",
    "OBSERVAÇÕES COMPLEMENTARES",
    document.observations.trim() || "Não informadas.",
    "",
    displayDocumentValue(document.metadata.surgeonName),
    `CRM / UF: ${displayDocumentValue(document.metadata.surgeonCrm)}`,
    "Assinatura do médico responsável: ______________________________",
  ].join("\n");
}

export function documentFileName(document: SurgicalDocument) {
  const title = document.title.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  return `plastidoc-${title || "descricao"}-${documentReference(document).toLowerCase()}.pdf`;
}
