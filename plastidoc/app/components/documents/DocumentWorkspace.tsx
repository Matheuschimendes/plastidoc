"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, FilePlus2, Pencil } from "lucide-react";
import type { SurgicalDocument } from "@/lib/surgical-document";
import { DescriptionDocument } from "./DescriptionDocument";
import { DocumentActions } from "./DocumentActions";
import { DocumentMetadataForm } from "./DocumentMetadataForm";
import styles from "./document.module.css";

export function DocumentWorkspace({ initialDocument, onBack, onNew }: {
  initialDocument: SurgicalDocument;
  onBack?: (document: SurgicalDocument) => void;
  onNew?: () => void;
}) {
  const [document, setDocument] = useState(initialDocument);
  const [editing, setEditing] = useState(false);

  return (
    <div className={styles.workspace}>
      <div className={styles.workspaceHeading}>
        <div>{onBack ? <button type="button" className={styles.backLink} onClick={() => onBack(document)}><ArrowLeft size={15} aria-hidden="true" />Voltar à edição</button> : <Link href="/descriptions" className={styles.backLink}><ArrowLeft size={15} aria-hidden="true" />Minhas descrições</Link>}<h1>Documento cirúrgico</h1><p>Revise a identificação e o texto antes de baixar, imprimir ou compartilhar.</p></div>
        <div className={styles.workspaceControls}><button type="button" onClick={() => setEditing((value) => !value)} className={styles.editButton}><Pencil size={16} aria-hidden="true" />{editing ? "Ocultar edição" : "Editar informações"}</button>{onNew && <button type="button" className={styles.editButton} onClick={onNew}><FilePlus2 size={16} aria-hidden="true" />Nova descrição</button>}</div>
      </div>
      <div className={styles.exportBar}><div><strong>{document.title}</strong><span>Formato A4 · identificação, descrição e assinatura</span></div><DocumentActions document={document} /></div>
      <div className={`${styles.workspaceGrid} ${editing ? styles.withEditor : ""}`}>
        {editing && <aside className={styles.editor} aria-label="Editar documento">
          <DocumentMetadataForm value={document.metadata} onChange={(field, value) => setDocument((current) => ({ ...current, status: "Rascunho", metadata: { ...current.metadata, [field]: value } }))} />
          <label className={styles.textLabel} htmlFor="document-content-editor">Descrição do procedimento</label><textarea id="document-content-editor" rows={12} value={document.content} onChange={(event) => setDocument((current) => ({ ...current, status: "Rascunho", content: event.target.value }))} />
          <label className={styles.textLabel} htmlFor="document-observations-editor">Observações complementares</label><textarea id="document-observations-editor" rows={4} value={document.observations} onChange={(event) => setDocument((current) => ({ ...current, status: "Rascunho", observations: event.target.value }))} />
          <button type="button" className={styles.dialogPrimary} disabled={!document.content.trim()} onClick={() => { setDocument((current) => ({ ...current, status: "Finalizada" })); setEditing(false); }}><Check size={16} aria-hidden="true" />Concluir revisão</button>
        </aside>}
        <div className={styles.documentArea}><DescriptionDocument document={document} /></div>
      </div>
      <p className={styles.retentionNote}>Baixe o PDF para guardar uma cópia. As alterações desta demonstração não são gravadas no histórico.</p>
    </div>
  );
}
