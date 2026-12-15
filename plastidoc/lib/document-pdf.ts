import type { Content, TDocumentDefinitions } from "pdfmake/interfaces";
import { documentCreatedAt, documentFields, documentReference, displayDocumentValue, type SurgicalDocument } from "./surgical-document";

type PdfRuntime = { engine: typeof import("pdfmake/build/pdfmake"); fonts: Record<string, string> };
let pdfEngine: Promise<PdfRuntime> | null = null;

const PAGE = { width: 595.28, marginX: 44, marginTop: 62, marginBottom: 58 };
const CONTENT_WIDTH = PAGE.width - PAGE.marginX * 2;
const COLORS = {
  ink: "#292334", text: "#393341", muted: "#6e6479", accent: "#5b3fd6",
  border: "#e1dceb", surface: "#f6f4fb", draft: "#8a5a17", final: "#356447",
};

// Clover artwork from Lucide (ISC), matching the application's brand mark.
const BRAND_MARK = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="8" fill="${COLORS.accent}"/>
  <g transform="translate(6 6) scale(.83333)" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16.17 7.83 2 22"/>
    <path d="M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12"/>
    <path d="m7.83 7.83 8.34 8.34"/>
  </g>
</svg>`;

type DocumentField = { label: string; value: string };

function fieldRow(...fields: [DocumentField, number][]): any[] {
  return fields.flatMap(([field, span]) => [
    {
      colSpan: span,
      stack: [
        { text: field.label.toUpperCase(), style: "fieldLabel" },
        { text: field.value, style: field.label === "Paciente" ? "patientValue" : "fieldValue" },
      ],
    },
    ...Array.from({ length: span - 1 }, () => ({})),
  ]);
}

function sectionTitle(number: string, title: string): any {
  return {
    text: [{ text: `${number}   `, color: COLORS.accent }, { text: title }],
    style: "sectionTitle", headlineLevel: 1,
  };
}

function paragraphs(text: string, fallback: string): Content[] {
  return (text.trim() || fallback).split(/\n\s*\n/).filter(Boolean)
    .map((paragraph) => ({
      text: paragraph, margin: [0, 0, 0, 7],
      // Keep brief paragraphs together; longer text must be able to span pages.
      unbreakable: isBriefText(paragraph),
    }));
}

function isBriefText(text: string) {
  return text.length <= 600 && text.split(/\r\n|\r|\n/).length <= 6;
}

function headerPatient(value: string) {
  const name = Array.from(displayDocumentValue(value).replace(/\s+/g, " "));
  // Only the repeated header is abbreviated; identification keeps the full name.
  return name.length > 48 ? `${name.slice(0, 45).join("")}...` : name.join("");
}

async function getPdfEngine() {
  if (!pdfEngine) {
    pdfEngine = Promise.all([
      import("pdfmake/build/pdfmake"),
      import("pdfmake/build/vfs_fonts"),
    ]).then(([engine, fonts]) => {
      return { engine: engine.default, fonts: fonts.default };
    }).catch((error) => {
      pdfEngine = null;
      throw error;
    });
  }
  return pdfEngine;
}

export function documentPdfDefinition(document: SurgicalDocument): TDocumentDefinitions {
  const [patient, record, date, time, hospital, surgeon, crm, anesthesia, team, indication] = documentFields(document);
  const reference = documentReference(document);
  const isDraft = document.status === "Rascunho";
  const signatureText = `${document.metadata.surgeonName}\n${document.metadata.surgeonCrm}`;

  return {
    pageSize: "A4",
    pageMargins: [PAGE.marginX, PAGE.marginTop, PAGE.marginX, PAGE.marginBottom],
    info: {
      title: `Descrição cirúrgica - ${document.title}`,
      author: document.metadata.surgeonName || "PlastiDoc",
      creator: "PlastiDoc",
      subject: "Descrição do procedimento cirúrgico",
    },
    defaultStyle: { font: "Roboto", fontSize: 10.5, color: COLORS.text, lineHeight: 1.35 },
    header: (page): Content => page > 1 ? {
      stack: [
        { columns: [
          { text: "PlastiDoc | Descrição cirúrgica", bold: true },
          { text: reference, alignment: "right", width: 110 },
        ] },
        { text: `Paciente: ${headerPatient(document.metadata.patientName)}`, margin: [0, 4, 0, 8] },
        { canvas: [{ type: "line", x1: 0, y1: 0, x2: CONTENT_WIDTH, y2: 0, lineWidth: 0.6, lineColor: COLORS.border }] },
      ], fontSize: 8, lineHeight: 1, color: COLORS.muted, margin: [PAGE.marginX, 17, PAGE.marginX, 0],
    } : { text: "" },
    footer: (page, total, pageSize): Content => ({
      stack: [
        { canvas: [{ type: "line", x1: 0, y1: 0, x2: pageSize.width - PAGE.marginX * 2, y2: 0, lineWidth: 0.6, lineColor: COLORS.border }] },
        { columns: [
          { text: [{ text: "PlastiDoc", bold: true }, { text: `  |  ${reference}` }] },
          { text: `Página ${page} de ${total}`, alignment: "right", width: 100 },
        ], margin: [0, 9, 0, 0] },
      ], color: COLORS.muted, fontSize: 8, lineHeight: 1, margin: [PAGE.marginX, 18, PAGE.marginX, 0],
    }),
    content: [
      // The first page has no running header and can use the standard top inset.
      { columns: [
        { columns: [
          { svg: BRAND_MARK, width: 32 },
          { stack: [
            { text: [{ text: "Plasti", color: COLORS.ink }, { text: "Doc", color: COLORS.accent }], bold: true, fontSize: 21, lineHeight: 1 },
            { text: "DOCUMENTAÇÃO CIRÚRGICA", fontSize: 7, characterSpacing: 0.8, color: COLORS.muted, lineHeight: 1, margin: [0, 5, 0, 0] },
          ] },
        ], columnGap: 10 },
        { width: 104, stack: [
          { text: reference, alignment: "right", fontSize: 9, bold: true, color: COLORS.ink, lineHeight: 1, margin: [0, 0, 0, 6] },
          { table: { widths: [88], body: [[{
            text: document.status.toUpperCase(), bold: true, fontSize: 7.5, alignment: "center", lineHeight: 1,
            color: isDraft ? COLORS.draft : COLORS.final, fillColor: isDraft ? "#fff5e2" : "#edf6ef",
          }]] }, layout: {
            hLineWidth: () => 0, vLineWidth: () => 0,
            paddingLeft: () => 8, paddingRight: () => 8, paddingTop: () => 4, paddingBottom: () => 4,
          } },
        ] },
      ], columnGap: 24, margin: [0, PAGE.marginX - PAGE.marginTop, 0, 0] },
      { canvas: [
        { type: "line", x1: 0, y1: 0, x2: CONTENT_WIDTH, y2: 0, lineWidth: 0.6, lineColor: COLORS.border },
        { type: "line", x1: 0, y1: 0, x2: 40, y2: 0, lineWidth: 2, lineColor: COLORS.accent },
      ], margin: [0, 15, 0, 18] },
      { text: "DESCRIÇÃO CIRÚRGICA", fontSize: 8.5, bold: true, characterSpacing: 1, color: COLORS.accent, margin: [0, 0, 0, 6] },
      { text: document.title.trim() || "Procedimento não selecionado", fontSize: 22, bold: true, lineHeight: 1.1, color: COLORS.ink, margin: [0, 0, 0, 7] },
      { text: `Data do registro: ${documentCreatedAt(document.createdAt)}`, color: COLORS.muted, fontSize: 8.5, margin: [0, 0, 0, 17] },
      sectionTitle("01", "IDENTIFICAÇÃO DO PROCEDIMENTO"),
      { table: { widths: ["*", "*", "*", "*", "*", "*"], body: [
        fieldRow([patient, 4], [record, 2]),
        fieldRow([date, 2], [time, 1], [hospital, 3]),
        fieldRow([surgeon, 4], [crm, 2]),
        fieldRow([anesthesia, 3], [team, 3]),
        fieldRow([indication, 6]),
      ] }, layout: {
        hLineWidth: () => 0.5, vLineWidth: () => 0,
        hLineColor: () => COLORS.border, fillColor: (row) => row === 0 ? COLORS.surface : null,
        paddingLeft: () => 10, paddingRight: () => 10, paddingTop: () => 6, paddingBottom: () => 6,
      }, margin: [0, 0, 0, 17] },
      sectionTitle("02", "DESCRIÇÃO DO PROCEDIMENTO"),
      ...paragraphs(document.content, "Descrição ainda não preenchida."),
      { unbreakable: isBriefText(`${document.observations}\n${signatureText}`), stack: [
        { ...sectionTitle("03", "OBSERVAÇÕES COMPLEMENTARES"), margin: [0, 9, 0, 8] },
        ...paragraphs(document.observations, "Não informadas."),
        { unbreakable: isBriefText(signatureText), stack: [
          { canvas: [{ type: "line", x1: 0, y1: 0, x2: 280, y2: 0, lineWidth: 0.7, lineColor: "#b5aabd" }], margin: [0, 24, 0, 10] },
          { text: displayDocumentValue(document.metadata.surgeonName), bold: true, fontSize: 10, color: COLORS.ink },
          { text: `CRM / UF: ${displayDocumentValue(document.metadata.surgeonCrm)}`, fontSize: 9, color: COLORS.muted, margin: [0, 3, 0, 0] },
          { text: "Assinatura do médico responsável", fontSize: 8, color: COLORS.muted, margin: [0, 4, 0, 0] },
        ], alignment: "center", lineHeight: 1.1, margin: [(CONTENT_WIDTH - 280) / 2, 0, (CONTENT_WIDTH - 280) / 2, 0] },
      ] },
    ],
    styles: {
      sectionTitle: { fontSize: 9, bold: true, color: COLORS.ink, characterSpacing: 0.3, lineHeight: 1.1, margin: [0, 0, 0, 9] },
      fieldLabel: { fontSize: 7.5, color: COLORS.muted, lineHeight: 1.1, margin: [0, 0, 0, 3] },
      fieldValue: { fontSize: 9.5, color: COLORS.text, lineHeight: 1.2 },
      patientValue: { fontSize: 10.5, bold: true, color: COLORS.ink, lineHeight: 1.2 },
    },
    pageBreakBefore: (node, following) => {
      if (node.headlineLevel !== 1) return false;
      const remaining = node.startPosition.pageInnerHeight * (1 - node.startPosition.verticalRatio);
      return following.length === 0 || remaining < 56;
    },
  };
}

export async function generateDocumentPdf(document: SurgicalDocument): Promise<Blob> {
  const { engine, fonts } = await getPdfEngine();
  return new Promise((resolve, reject) => {
    try {
      engine.createPdf(documentPdfDefinition(document), undefined, undefined, fonts).getBlob(resolve);
    } catch (error) {
      reject(error);
    }
  });
}
