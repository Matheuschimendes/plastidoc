"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, FileText, SlidersHorizontal } from "lucide-react";
import { surgeryOptions } from "@/lib/surgeries";
import styles from "@/app/home.module.css";

const techniques = ["Dual plane", "Subglandular", "Submuscular"];

export function ProductPreview() {
  const [surgeryId, setSurgeryId] = useState(surgeryOptions[0].id);
  const [technique, setTechnique] = useState(techniques[0]);
  const [showPreview, setShowPreview] = useState(false);
  const surgery = surgeryOptions.find((option) => option.id === surgeryId)!;
  const isAugmentation = surgeryId === "mamoplastia-aumento";

  return (
    <div className={styles.previewCanvas}>
      <div className={styles.canvasLabel}><span />SEU PRÓXIMO REGISTRO COMEÇA AQUI</div>
      <div className={styles.previewPanel}>
        <div className={styles.previewHeader}>
          <span className={styles.previewIcon}><FileText size={21} strokeWidth={1.6} aria-hidden="true" /></span>
          <div><strong>Nova descrição</strong><span>Clareza em cada etapa.</span></div>
          <span className={styles.demoBadge}>PRÉVIA</span>
        </div>
        <div className={styles.previewProgress}>
          <span><span className={styles.stepDone}><Check size={12} aria-hidden="true" /></span>Procedimento</span><i />
          <span className={!showPreview ? styles.currentStep : ""}><span className={styles.stepNumber}>2</span>Detalhes</span><i />
          <span className={showPreview ? styles.currentStep : ""}><span className={styles.stepNumber}>3</span>Revisão</span>
        </div>
        <div className={styles.previewContent}>
          {showPreview ? (
            <div className={styles.documentPreview} aria-live="polite">
              <span className={styles.documentLabel}>DESCRIÇÃO ILUSTRATIVA</span>
              <h3>{surgery.label}</h3>
              <p>Procedimento selecionado: {surgery.label.toLowerCase()}.</p>
              {isAugmentation && <p>Técnica selecionada: {technique}.</p>}
              <p>Registro preparado para complementação e revisão pelo médico responsável.</p>
              <span className={styles.documentFootnote}>Este exemplo apresenta o fluxo da plataforma.</span>
            </div>
          ) : (
            <>
              <div className={styles.previewSectionLabel}><SlidersHorizontal size={15} aria-hidden="true" />PERSONALIZE SEU REGISTRO</div>
              <label className={styles.previewFieldLabel} htmlFor="preview-surgery">Procedimento</label>
              <div className={styles.selectWrapper}>
                <select id="preview-surgery" value={surgeryId} onChange={(event) => setSurgeryId(event.target.value)}>
                  {surgeryOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
                </select><ChevronDown size={16} aria-hidden="true" />
              </div>
              {isAugmentation ? (
                <fieldset className={styles.techniqueField}>
                  <legend>Técnica utilizada</legend>
                  <div className={styles.techniqueOptions}>
                    {techniques.map((option) => <button key={option} type="button" aria-pressed={technique === option} onClick={() => setTechnique(option)} className={technique === option ? styles.selectedTechnique : ""}>{technique === option && <Check size={13} aria-hidden="true" />}{option}</button>)}
                  </div>
                </fieldset>
              ) : (
                <div className={styles.procedureNote}><Check size={16} aria-hidden="true" />Procedimento selecionado. Na plataforma, você personaliza as próximas etapas.</div>
              )}
              <div className={styles.previewHint}><p>Suas escolhas dão forma à descrição.<br /><strong>A revisão final é sempre sua.</strong></p></div>
            </>
          )}
          <button type="button" className={styles.previewAction} onClick={() => setShowPreview((current) => !current)}>
            {showPreview ? <><ArrowLeft size={16} aria-hidden="true" />Editar escolhas</> : <>Visualizar descrição<ArrowRight size={16} aria-hidden="true" /></>}
          </button>
        </div>
        <div className={styles.previewFooter}><span />Seu conhecimento. Um registro mais organizado.</div>
      </div>
      <div className={styles.canvasFooter}><span>FEITO PARA A SUA ROTINA</span><span>01 — 03</span></div>
    </div>
  );
}
