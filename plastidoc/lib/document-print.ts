import { documentCreatedAt, documentFields, documentReference, displayDocumentValue, type SurgicalDocument } from "./surgical-document";

function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);
}

export function printableDocumentHtml(document: SurgicalDocument) {
  const escape = escapeHtml;
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>PlastiDoc - ${escape(document.title)}</title><style>
    @page { size: A4; margin: 16mm; }
    * { box-sizing: border-box; } body { margin: 0; color: #35313f; font-family: Arial, sans-serif; font-size: 10pt; line-height: 1.6; }
    header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e7e0ec; padding-bottom: 15px; }
    .brand { font-size: 23pt; font-weight: bold; color: #30283f; }.brand span { color: #5b3fd6; } .identity { text-align: right; font-size: 8pt; color: #897495; }
    .kicker { font-size: 8pt; letter-spacing: 1px; color: #947ba8; margin-top: 22px; } h1 { font-size: 19pt; color: #30283f; margin: 5px 0; line-height: 1.3; }
    .date { color: #95849f; font-size: 8pt; } h2 { font-size: 9pt; color: #72518b; margin: 20px 0 8px; break-after: avoid; }
    dl { display: grid; grid-template-columns: 1fr 1fr; margin: 0; column-gap: 20px; } dl > div { border-bottom: 1px solid #eee9f2; padding: 8px 0; break-inside: avoid; }
    dt { font-size: 7pt; color: #95849f; } dd { margin: 3px 0 0; color: #54445e; font-size: 9pt; overflow-wrap: anywhere; }
    p { white-space: pre-wrap; overflow-wrap: anywhere; orphans: 3; widows: 3; margin: 0 0 10px; } .signature { break-inside: avoid; text-align: center; padding-top: 35px; }
    .signature > div { border-top: 1px solid #bcb0c6; width: 65%; margin: 0 auto 10px; } .signature p { font-size: 8pt; color: #9985a6; margin-top: 5px; }
    footer { margin-top: 26px; padding-top: 10px; border-top: 1px solid #eee9f2; font-size: 8pt; color: #9a87a7; }
  </style></head><body>
    <header><div class="brand">Plasti<span>Doc</span></div><div class="identity">${escape(document.status)}<br>${escape(documentReference(document))}</div></header>
    <div class="kicker">DESCRIÇÃO CIRÚRGICA</div><h1>${escape(document.title || "Procedimento não selecionado")}</h1><div class="date">Data do registro: ${escape(documentCreatedAt(document.createdAt))}</div>
    <h2>IDENTIFICAÇÃO DO PROCEDIMENTO</h2><dl>${documentFields(document).map(({ label, value }) => `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join("")}</dl>
    <h2>DESCRIÇÃO DO PROCEDIMENTO</h2>${document.content.trim().split(/\n\s*\n/).filter(Boolean).map((text) => `<p>${escape(text)}</p>`).join("")}
    <h2>OBSERVAÇÕES COMPLEMENTARES</h2><p>${escape(document.observations.trim() || "Não informadas.")}</p>
    <div class="signature"><div></div><strong>${escape(displayDocumentValue(document.metadata.surgeonName))}</strong><br>CRM / UF: ${escape(displayDocumentValue(document.metadata.surgeonCrm))}<p>Assinatura do médico responsável</p></div>
    <footer>PlastiDoc · Descrição cirúrgica · ${escape(documentReference(document))}</footer>
  </body></html>`;
}

export function printSurgicalDocument(document: SurgicalDocument, onError: () => void) {
  const frame = window.document.createElement("iframe");
  frame.title = "Documento para impressão";
  frame.setAttribute("aria-hidden", "true");
  frame.setAttribute("data-document-print", "");
  frame.tabIndex = -1;
  Object.assign(frame.style, { position: "fixed", width: "1px", height: "1px", right: "0", bottom: "0", opacity: "0", pointerEvents: "none" });
  frame.onload = () => {
    setTimeout(() => {
      try {
        if (!frame.contentWindow) throw new Error("Impressão indisponível.");
        frame.contentWindow.addEventListener("afterprint", () => setTimeout(() => frame.remove(), 1000), { once: true });
        frame.contentWindow.focus();
        frame.contentWindow.print();
      } catch {
        frame.remove();
        onError();
      }
    }, 150);
  };
  frame.srcdoc = printableDocumentHtml(document);
  window.document.body.append(frame);
  setTimeout(() => frame.remove(), 5 * 60 * 1000);
}
