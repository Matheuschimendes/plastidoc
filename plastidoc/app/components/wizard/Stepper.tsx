interface StepperProps {
  steps: string[];
  currentStep: number;
}

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <>
      <div className="md:hidden" aria-live="polite">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-muted">Etapa {currentStep + 1} de {steps.length}</span>
          <strong className="text-sm font-semibold text-primary-dark">{steps[currentStep]}</strong>
        </div>
        <progress
          value={currentStep + 1}
          max={steps.length}
          aria-label="Progresso da descrição"
          className="mt-4 block h-1.5 w-full overflow-hidden rounded-full border-0 bg-brand-light [&::-moz-progress-bar]:bg-brand [&::-webkit-progress-bar]:bg-brand-light [&::-webkit-progress-value]:bg-brand"
        />
      </div>
      <ol className="hidden items-start justify-between gap-2 md:flex" aria-label="Etapas da descrição">
        {steps.map((step, index) => (
          <li key={step} className="flex min-w-0 flex-1 flex-col items-center" aria-current={index === currentStep ? "step" : undefined}>
            <div className="flex w-full items-center">
              <span className={`flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${index <= currentStep ? "border-brand bg-brand text-white" : "border-border bg-white text-muted"}`}>{index + 1}</span>
              {index < steps.length - 1 && <span className="mx-2 h-px flex-1 bg-border" />}
            </div>
            <span className={`mt-2 max-w-full text-center text-[11px] leading-5 font-medium break-words ${index === currentStep ? "text-primary-dark" : "text-muted"}`}>{step}</span>
          </li>
        ))}
      </ol>
    </>
  );
}
