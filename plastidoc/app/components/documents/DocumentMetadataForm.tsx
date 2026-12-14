"use client";

import { useId } from "react";
import type { DocumentMetadata } from "@/lib/surgical-document";
import styles from "./document.module.css";

const fields: { key: keyof DocumentMetadata; label: string; placeholder?: string; type?: string; wide?: boolean }[] = [
  { key: "patientName", label: "Nome do paciente", placeholder: "Nome completo", wide: true },
  { key: "recordNumber", label: "Prontuário / identificação", placeholder: "Número do prontuário" },
  { key: "hospital", label: "Hospital / clínica", placeholder: "Local do procedimento" },
  { key: "surgeryDate", label: "Data da cirurgia", type: "date" },
  { key: "surgeryTime", label: "Horário da cirurgia", type: "time" },
  { key: "surgeonName", label: "Médico responsável", placeholder: "Nome do médico" },
  { key: "surgeonCrm", label: "CRM / UF", placeholder: "Ex.: CRM/CE 00000" },
  { key: "anesthesia", label: "Anestesia", placeholder: "Tipo de anestesia informado" },
  { key: "team", label: "Equipe / auxiliares", placeholder: "Profissionais envolvidos" },
  { key: "indication", label: "Diagnóstico / indicação", placeholder: "Informação a incluir no registro", wide: true },
];

export function DocumentMetadataForm({ value, onChange }: {
  value: DocumentMetadata;
  onChange: (field: keyof DocumentMetadata, value: string) => void;
}) {
  const id = useId();
  return (
    <fieldset className={styles.metadataForm}>
      <legend>Identificação e informações do procedimento</legend>
      <p className={styles.formHelp}>Preencha os dados que devem acompanhar a descrição. Os campos em branco aparecerão como “Não informado”.</p>
      <div className={styles.formGrid}>
        {fields.map((field) => <div key={field.key} className={field.wide ? styles.wideField : undefined}>
          <label htmlFor={`${id}-${field.key}`}>{field.label}</label>
          <input id={`${id}-${field.key}`} type={field.type ?? "text"} value={value[field.key]} onChange={(event) => onChange(field.key, event.target.value)} placeholder={field.placeholder} maxLength={field.key === "indication" || field.key === "team" ? 1000 : 200} autoComplete="off" />
        </div>)}
      </div>
    </fieldset>
  );
}
