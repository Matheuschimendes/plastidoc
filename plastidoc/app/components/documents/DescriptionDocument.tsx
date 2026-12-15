import { documentCreatedAt, documentFields, documentReference, displayDocumentValue, type SurgicalDocument } from "@/lib/surgical-document";
import styles from "./document.module.css";

export function DescriptionDocument({ document, compact = false }: { document: SurgicalDocument; compact?: boolean }) {
  return (
    <article className={`${styles.paper} ${compact ? styles.compactPaper : ""}`} aria-label="Documento de descrição cirúrgica">
      <header className={styles.paperHeader}>
        <div><span className={styles.wordmark}>Plasti<span>Doc</span></span><p>DOCUMENTAÇÃO CIRÚRGICA</p></div>
        <div className={styles.documentIdentity}><span className={`${styles.documentStatus} ${document.status === "Rascunho" ? styles.draftStatus : ""}`}>{document.status}</span><span>{documentReference(document)}</span></div>
      </header>
      <div className={styles.paperTitle}><span>DESCRIÇÃO CIRÚRGICA</span><h2>{document.title || "Procedimento não selecionado"}</h2><p>Data do registro: {documentCreatedAt(document.createdAt)}</p></div>
      <section className={styles.identification}><h3>Identificação do procedimento</h3><dl>{documentFields(document).map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
      <section className={styles.documentSection}><h3>Descrição do procedimento</h3>{document.content.trim() ? document.content.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>) : <p className={styles.emptyText}>A descrição será montada conforme as opções forem selecionadas.</p>}</section>
      <section className={styles.documentSection}><h3>Observações complementares</h3><p>{document.observations.trim() || "Não informadas."}</p></section>
      <footer className={styles.signature}><div className={styles.signatureLine} /><strong>{displayDocumentValue(document.metadata.surgeonName)}</strong><span>CRM / UF: {displayDocumentValue(document.metadata.surgeonCrm)}</span><p>Assinatura do médico responsável</p></footer>
      <div className={styles.paperFooter}>PlastiDoc · Descrição cirúrgica · {documentReference(document)}</div>
    </article>
  );
}
