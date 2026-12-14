"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Download, FileUp, LoaderCircle, MessageCircle, Printer, X } from "lucide-react";
import { toast } from "sonner";
import { documentFileName, documentPlainText, type SurgicalDocument } from "@/lib/surgical-document";
import { generateDocumentPdf } from "@/lib/document-pdf";
import { printSurgicalDocument } from "@/lib/document-print";
import styles from "./document.module.css";

function downloadFile(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const anchor = window.document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  window.document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const input = window.document.createElement("textarea");
  input.value = text;
  Object.assign(input.style, { position: "fixed", left: "-9999px", top: "0" });
  window.document.body.append(input);
  input.select();
  const copied = window.document.execCommand("copy");
  input.remove();
  if (!copied) throw new Error("Cópia indisponível.");
}

export function DocumentActions({ document }: { document: SurgicalDocument }) {
  const [busy, setBusy] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState(false);
  const [canShareFile, setCanShareFile] = useState(false);
  const [retry, setRetry] = useState(0);
  const [phone, setPhone] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const disabled = !document.content.trim();
  const text = documentPlainText(document);
  const digits = phone.replace(/\D/g, "");
  const validPhone = !phone.trim() || /^[1-9]\d{7,14}$/.test(digits);
  const baseWhatsAppUrl = `https://wa.me/${digits}`;
  const textUrl = `${baseWhatsAppUrl}?text=${encodeURIComponent(text)}`;
  const longText = textUrl.length > 6500;

  useEffect(() => {
    if (!shareOpen) return;
    let cancelled = false;
    const previousOverflow = window.document.body.style.overflow;
    window.document.body.style.overflow = "hidden";
    setFile(null);
    setFileError(false);
    setCanShareFile(false);
    generateDocumentPdf(document).then((blob) => {
      if (cancelled) return;
      const generated = new File([blob], documentFileName(document), { type: "application/pdf" });
      setFile(generated);
      try {
        setCanShareFile(Boolean(navigator.canShare?.({ files: [generated] })));
      } catch {
        setCanShareFile(false);
      }
    }).catch(() => {
      if (!cancelled) setFileError(true);
    });
    return () => {
      cancelled = true;
      window.document.body.style.overflow = previousOverflow;
    };
  }, [shareOpen, document, retry]);

  async function downloadPdf() {
    setBusy(true);
    try {
      downloadFile(await generateDocumentPdf(document), documentFileName(document));
      toast.success("PDF preparado", { description: "O download do documento foi iniciado." });
    } catch {
      toast.error("Não foi possível gerar o PDF. Tente novamente.");
    } finally {
      setBusy(false);
    }
  }

  async function copyDocument() {
    try {
      await copyText(text);
      toast.success("Documento copiado", { description: "O texto inclui a identificação e as observações." });
    } catch {
      toast.error("Seu navegador não permitiu copiar o texto. Use o PDF para guardar uma cópia.");
    }
  }

  async function sharePdf() {
    if (!file) return;
    try {
      await navigator.share({ files: [file], title: document.title });
      dialog.current?.close();
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      toast.error("Não foi possível compartilhar o arquivo. Baixe o PDF para anexá-lo no WhatsApp.");
    }
  }

  return (
    <>
      <div className={styles.actions} role="group" aria-label="Ações do documento">
        <button type="button" className={styles.pdfButton} disabled={disabled || busy} onClick={downloadPdf}>{busy ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : <Download size={16} aria-hidden="true" />}{busy ? "Gerando PDF…" : "Baixar PDF"}</button>
        <button type="button" disabled={disabled} onClick={() => printSurgicalDocument(document, () => toast.error("Não foi possível abrir a impressão. Baixe o PDF para imprimir pelo leitor de arquivos."))}><Printer size={16} aria-hidden="true" />Imprimir</button>
        <button type="button" className={styles.whatsAppButton} disabled={disabled} onClick={() => { dialog.current?.showModal(); setShareOpen(true); }}><MessageCircle size={16} aria-hidden="true" />WhatsApp</button>
        <button type="button" disabled={disabled} onClick={copyDocument}><Copy size={16} aria-hidden="true" />Copiar</button>
      </div>
      <dialog ref={dialog} className={styles.shareDialog} aria-labelledby="share-document-title" onClose={() => setShareOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className={styles.shareHeader}><div><span>COMPARTILHAR DOCUMENTO</span><h2 id="share-document-title">Enviar pelo WhatsApp</h2></div><button type="button" aria-label="Fechar compartilhamento" onClick={() => dialog.current?.close()}><X size={20} aria-hidden="true" /></button></div>
        <p className={styles.shareIntro}>Escolha como compartilhar a versão atual da descrição.</p>
        <section className={styles.shareSection}>
          <h3><FileUp size={18} aria-hidden="true" />Documento em PDF</h3>
          {!file && !fileError ? <p role="status" className={styles.preparingFile}><LoaderCircle size={16} className="animate-spin" aria-hidden="true" />Preparando o arquivo…</p> : fileError ? <><p>Não foi possível preparar o arquivo.</p><button type="button" className={styles.dialogSecondary} onClick={() => setRetry((value) => value + 1)}>Tentar novamente</button></> : canShareFile ? <><p>Abra a lista de aplicativos, selecione o WhatsApp e escolha o contato.</p><button type="button" className={styles.dialogPrimary} onClick={sharePdf}><FileUp size={16} aria-hidden="true" />Compartilhar PDF</button></> : <><p>Este navegador não compartilha arquivos diretamente. Baixe o PDF e anexe-o na conversa do WhatsApp.</p><button type="button" className={styles.dialogSecondary} onClick={() => file && downloadFile(file, file.name)}><Download size={16} aria-hidden="true" />Baixar PDF para anexar</button></>}
        </section>
        <section className={styles.shareSection}>
          <h3><MessageCircle size={18} aria-hidden="true" />Enviar como texto</h3>
          <label htmlFor="document-whatsapp-phone">WhatsApp com DDI (opcional, para o texto)</label>
          <input id="document-whatsapp-phone" type="tel" inputMode="tel" placeholder="55 85 99999-9999" maxLength={30} value={phone} onChange={(event) => setPhone(event.target.value)} aria-invalid={!validPhone} aria-describedby="document-whatsapp-help" />
          <p id="document-whatsapp-help">{validPhone ? "Deixe em branco para escolher o contato no WhatsApp." : "Informe o número completo, incluindo DDI e DDD."}</p>
          {longText ? <><p>O texto é extenso. Copie o conteúdo completo e cole na conversa, ou compartilhe o PDF.</p><button type="button" className={styles.dialogSecondary} onClick={copyDocument}><Copy size={16} aria-hidden="true" />Copiar texto completo</button>{validPhone && <a className={styles.dialogPrimary} href={baseWhatsAppUrl} target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>}</> : validPhone && <a className={styles.dialogPrimary} href={textUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" />Enviar texto pelo WhatsApp</a>}
        </section>
      </dialog>
    </>
  );
}
