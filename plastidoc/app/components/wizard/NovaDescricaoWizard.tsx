"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, FileText, Save } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/app/components/ui/button";
import { Card, CardContent } from "@/app/components/ui/card";
import { Textarea } from "@/app/components/ui/textarea";
import { Stepper } from "@/app/components/wizard/Stepper";
import { SurgeryCard } from "@/app/components/surgery/SurgeryCard";
import { useDescription } from "@/app/providers/DescriptionProvider";
import { surgeryOptions } from "@/lib/surgeries";
import type { SurgicalDocument } from "@/lib/surgical-document";
import { DescriptionDocument } from "@/app/components/documents/DescriptionDocument";
import { DocumentActions } from "@/app/components/documents/DocumentActions";
import { DocumentMetadataForm } from "@/app/components/documents/DocumentMetadataForm";
import { DocumentWorkspace } from "@/app/components/documents/DocumentWorkspace";
import documentStyles from "@/app/components/documents/document.module.css";

const steps = [
  "Identificação",
  "Tipo de cirurgia",
  "Técnica utilizada",
  "Solução aplicada",
  "Materiais",
  "Fechamento",
  "Curativos",
  "Revisão",
];

type Option = {
  id: string;
  label: string;
  text: string;
};

const techniqueOptions: Option[] = [
  {
    id: "subglandular",
    label: "Plano subglandular",
    text: "A prótese foi posicionada em plano subglandular, com dissecção da loja e hemostasia rigorosa.",
  },
  {
    id: "subfascial",
    label: "Plano subfascial",
    text: "A prótese foi posicionada em plano subfascial.",
  },
  {
    id: "dual-plane",
    label: "Dual Plane",
    text: "A prótese foi posicionada em técnica Dual Plane.",
  },
];

const solutionOptions: Option[] = [
  {
    id: "antisseptica",
    label: "Solução antisséptica",
    text: "Foi realizada irrigação com solução antisséptica.",
  },
  {
    id: "adrenalina",
    label: "Solução com adrenalina",
    text: "Foi utilizada solução com adrenalina para infiltração local.",
  },
  {
    id: "klein",
    label: "Solução de Klein",
    text: "Foi realizada infiltração com solução de Klein.",
  },
];

const materialOptions: Option[] = [
  {
    id: "protese",
    label: "Prótese de silicone",
    text: "Foi utilizada prótese de silicone.",
  },
  {
    id: "canula",
    label: "Cânula 4mm",
    text: "Foi utilizada cânula de 4mm.",
  },
  {
    id: "dreno",
    label: "Dreno Portovac",
    text: "Foi utilizado dreno Portovac.",
  },
];

const closureOptions: Option[] = [
  {
    id: "camadas",
    label: "Fechamento em camadas",
    text: "O fechamento foi realizado em camadas.",
  },
  {
    id: "intradermica",
    label: "Sutura intradérmica",
    text: "Foi realizada sutura intradérmica.",
  },
  {
    id: "nylon",
    label: "Nylon",
    text: "A pele foi fechada com fio nylon.",
  },
];

const dressingOptions: Option[] = [
  {
    id: "micropore",
    label: "Micropore",
    text: "Foi aplicado curativo com micropore.",
  },
  {
    id: "compressivo",
    label: "Curativo compressivo",
    text: "Foi realizado curativo compressivo.",
  },
  {
    id: "malha",
    label: "Malha cirúrgica",
    text: "Foi orientado uso de malha cirúrgica.",
  },
];

export function NovaDescricaoWizard() {
  const [step, setStep] = useState(0);
  const [editedContent, setEditedContent] = useState<string | null>(null);
  const [completedDocument, setCompletedDocument] = useState<SurgicalDocument | null>(null);

  const {
    data,
    updateField,
    generateDescription,
    createDescriptionPayload,
    resetDescription,
  } = useDescription();

  const {
    selectedSurgery,
    selectedTechnique,
    selectedSolution,
    selectedMaterial,
    selectedClosure,
    selectedDressing,
    observations,
    documentMetadata,
  } = data;

  const selectedSurgeryText =
    surgeryOptions.find((item) => item.id === selectedSurgery)?.text ?? "";

  const selectedTechniqueText =
    techniqueOptions.find((item) => item.id === selectedTechnique)?.text ?? "";

  const selectedSolutionText =
    solutionOptions.find((item) => item.id === selectedSolution)?.text ?? "";

  const selectedMaterialText =
    materialOptions.find((item) => item.id === selectedMaterial)?.text ?? "";

  const selectedClosureText =
    closureOptions.find((item) => item.id === selectedClosure)?.text ?? "";

  const selectedDressingText =
    dressingOptions.find((item) => item.id === selectedDressing)?.text ?? "";

  const generatedContent = useMemo(() => {
    return generateDescription([
      selectedSurgeryText,
      selectedTechniqueText,
      selectedSolutionText,
      selectedMaterialText,
      selectedClosureText,
      selectedDressingText,
    ]);
  }, [
    generateDescription,
    selectedSurgeryText,
    selectedTechniqueText,
    selectedSolutionText,
    selectedMaterialText,
    selectedClosureText,
    selectedDressingText,
  ]);

  const preview = editedContent ?? generatedContent;
  const document = useMemo<SurgicalDocument>(() => ({
    id: "preview",
    title: surgeryOptions.find((item) => item.id === selectedSurgery)?.label ?? "Procedimento não selecionado",
    status: "Rascunho",
    createdAt: null,
    metadata: documentMetadata,
    content: preview,
    observations,
  }), [selectedSurgery, documentMetadata, preview, observations]);

  function chooseField(field: "selectedSurgery" | "selectedTechnique" | "selectedSolution" | "selectedMaterial" | "selectedClosure" | "selectedDressing", value: string) {
    updateField(field, value);
    setEditedContent(null);
  }

  const canGoNext =
    step === 0 ||
    (step === 1 && selectedSurgery) ||
    (step === 2 && selectedTechnique) ||
    (step === 3 && selectedSolution) ||
    (step === 4 && selectedMaterial) ||
    (step === 5 && selectedClosure) ||
    (step === 6 && selectedDressing) ||
    step === 7;

  function nextStep() {
    if (!canGoNext) {
      toast.error("Seleção obrigatória", {
        description: "Escolha uma opção antes de continuar.",
      });

      return;
    }

    if (step < steps.length - 1) {
      setStep((current) => current + 1);
    }
  }

  function previousStep() {
    if (step > 0) {
      setStep((current) => current - 1);
    }
  }

  function handleSave(status: "Rascunho" | "Finalizada") {
    const payload = createDescriptionPayload(status, preview);
    setCompletedDocument({
      id: payload.id,
      title: document.title,
      status,
      createdAt: payload.createdAt,
      metadata: payload.metadata,
      content: payload.content,
      observations: payload.observations,
    });
    toast.success(status === "Rascunho" ? "Rascunho preparado" : "Documento preparado", {
      description: "Confira a versão final e baixe o PDF para guardar uma cópia.",
    });
  }

  function renderOptionList(
    options: Option[],
    selected: string,
    onSelect: (value: string) => void,
  ) {
    return (
      <div className="space-y-3">
        {options.map((option) => {
          const active = selected === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelect(option.id)}
              className={`w-full rounded-2xl border p-5 text-left transition hover:border-[var(--brand)] hover:bg-[var(--brand-light)] ${
                active
                  ? "border-[var(--brand)] bg-[var(--brand-light)]"
                  : "border-[var(--border)] bg-white"
              }`}
            >
              <h3 className="font-bold text-[var(--primary-dark)]">
                {option.label}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                {option.text}
              </p>
            </button>
          );
        })}
      </div>
    );
  }

  if (completedDocument) {
    return <DocumentWorkspace
      initialDocument={completedDocument}
      onBack={(current) => {
        updateField("documentMetadata", current.metadata);
        updateField("observations", current.observations);
        setEditedContent(current.content);
        setCompletedDocument(null);
      }}
      onNew={() => {
        resetDescription();
        setEditedContent(null);
        setCompletedDocument(null);
        setStep(0);
      }}
    />;
  }

  return (
    <section className="w-full rounded-3xl border border-[var(--border)] bg-white p-4 shadow-sm sm:p-6 lg:p-8">
      <Stepper steps={steps} currentStep={step} />

      {step === 0 && (
        <div className="mt-8">
          <h1 className="mb-3 text-2xl font-medium text-primary-dark">Nova descrição cirúrgica</h1>
          <p className="mb-7 text-sm leading-7 text-muted">Identifique o documento antes de escolher as etapas do procedimento.</p>
          <DocumentMetadataForm value={documentMetadata} onChange={(field, value) => updateField("documentMetadata", { ...documentMetadata, [field]: value })} />
        </div>
      )}

      {step === 1 && (
        <div className="mt-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-[var(--primary-dark)]">
              1. Tipo de cirurgia
            </h2>

            <p className="mt-2 text-sm text-[var(--muted)]">
              Selecione o tipo de cirurgia realizada
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {surgeryOptions.map((item) => (
              <SurgeryCard
                key={item.id}
                label={item.label}
                icon={item.icon}
                active={selectedSurgery === item.id}
                onClick={() => chooseField("selectedSurgery", item.id)}
              />
            ))}
          </div>
        </div>
      )}

      {step >= 2 && step <= 7 && (
        <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_380px]">
          <Card className="rounded-2xl border-[var(--border)] shadow-sm">
            <CardContent className="p-4 sm:p-6">
              <h2 className="text-xl font-bold text-[var(--primary-dark)]">
                {step}. {steps[step]}
              </h2>

              <p className="mt-2 text-sm text-[var(--muted)]">
                {step === 7
                  ? "Revise a descrição antes de salvar."
                  : "Selecione uma opção para continuar."}
              </p>

              <div className="mt-6">
                {step === 2 &&
                  renderOptionList(
                    techniqueOptions,
                    selectedTechnique,
                    (value) => chooseField("selectedTechnique", value),
                  )}

                {step === 3 &&
                  renderOptionList(solutionOptions, selectedSolution, (value) =>
                    chooseField("selectedSolution", value),
                  )}

                {step === 4 &&
                  renderOptionList(materialOptions, selectedMaterial, (value) =>
                    chooseField("selectedMaterial", value),
                  )}

                {step === 5 &&
                  renderOptionList(closureOptions, selectedClosure, (value) =>
                    chooseField("selectedClosure", value),
                  )}

                {step === 6 &&
                  renderOptionList(dressingOptions, selectedDressing, (value) =>
                    chooseField("selectedDressing", value),
                  )}

                {step === 7 && (
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="wizard-description-content" className="mb-2 block text-sm font-medium text-primary-dark">Descrição do procedimento</label>
                      <Textarea id="wizard-description-content" rows={12} value={preview} onChange={(event) => setEditedContent(event.target.value)} className="min-h-64 rounded-xl border-border leading-7" />
                    </div>
                    <div>
                      <label htmlFor="wizard-observations" className="mb-2 block text-sm font-medium text-primary-dark">Observações complementares</label>
                      <Textarea id="wizard-observations" placeholder="Adicione observações finais, se necessário..." value={observations} onChange={(event) => updateField("observations", event.target.value)} className="min-h-32 rounded-xl border-border" />
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <aside className={documentStyles.previewWrapper} aria-label="Prévia da descrição">
            <div className={documentStyles.previewHeading}><FileText size={18} aria-hidden="true" /><h3>Prévia da descrição</h3></div>
            <DescriptionDocument document={document} compact />
            <div className={documentStyles.previewActions}><DocumentActions document={document} /></div>
          </aside>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 border-t border-[var(--border)] pt-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
        <Button
          type="button"
          variant="outline"
          onClick={previousStep}
          disabled={step === 0}
          className="min-h-11 w-full rounded-xl sm:w-auto"
        >
          <ArrowLeft size={16} className="mr-2" />
          Voltar
        </Button>

        {step < steps.length - 1 ? (
          <Button
            type="button"
            onClick={nextStep}
            disabled={!canGoNext}
            className="min-h-11 w-full rounded-xl bg-[var(--brand)] px-5 text-white hover:bg-[var(--brand-hover)] sm:w-auto sm:px-8"
          >
            Próximo
            <ArrowRight size={16} className="ml-2" />
          </Button>
        ) : (
          <div className="flex w-full flex-col gap-3 sm:w-auto md:flex-row">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleSave("Rascunho")}
              disabled={!preview}
              className="min-h-11 w-full rounded-xl border-[var(--brand-border)] text-[var(--brand)] sm:w-auto"
            >
              <Save size={16} className="mr-2" />
              Gerar rascunho
            </Button>

            <Button
              type="button"
              onClick={() => handleSave("Finalizada")}
              disabled={!preview}
              className="min-h-11 w-full rounded-xl bg-[var(--brand)] px-5 text-white hover:bg-[var(--brand-hover)] sm:w-auto sm:px-8"
            >
              Finalizar descrição
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}