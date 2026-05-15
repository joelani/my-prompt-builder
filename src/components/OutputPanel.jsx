function CopyButton({ copied, step, onCopy }) {
  return (
    <button
      onClick={onCopy}
      className="text-[11px] tracking-wider uppercase font-mono px-4 py-1.5 rounded border transition-all duration-150 hover:cursor-pointer"
      style={{
        background: copied ? step.color : "transparent",
        borderColor: copied ? step.color : "#333333",
        color: copied ? "#0D0D0D" : step.color,
        fontWeight: copied ? 700 : 400,
      }}
    >
      {copied ? "✓ Copied" : "Copy Prompt"}
    </button>
  );
}
function PromptHeader({ activeStep, step, copied, onCopy }) {
  return (
    <div className="px-6 py-3.5 border-b border-neutral-900 flex items-center justify-between">
      <span className="text-[10px] text-neutral-600 tracking-[0.2em] uppercase font-mono">
        Generated Prompt — Step {activeStep}: {step.label}
      </span>
      <CopyButton copied={copied} step={step} onCopy={onCopy} />
    </div>
  );
}

function PromptPreview({ prompt }) {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <pre className="m-0 text-xs leading-7 text-neutral-500 whitespace-pre-wrap break-words font-mono">
        {prompt}
      </pre>
    </div>
  );
}

function StepPips({ steps, activeStep, onStepChange }) {
  return (
    <div className="flex items-center gap-1.5">
      {steps.map((s) => (
        <div
          key={s.id}
          onClick={() => onStepChange(s.id)}
          className="h-1.5 rounded-full cursor-pointer transition-all duration-200"
          style={{
            width: activeStep === s.id ? 20 : 6,
            background: activeStep === s.id ? s.color : "#2A2A2A",
          }}
        />
      ))}
    </div>
  );
}

function NavFooter({ steps, activeStep, step, onStepChange }) {
  const isFirst = activeStep === 1;
  const isLast = activeStep === 5;

  return (
    <div className="border-t border-neutral-900 px-6 py-3.5 flex items-center justify-between">
      <button
        onClick={() => onStepChange(Math.max(1, activeStep - 1))}
        disabled={isFirst}
        className="bg-transparent border border-neutral-800 rounded text-[11px] tracking-wider uppercase font-mono px-4 py-1.5 transition-colors duration-150"
        style={{
          color: isFirst ? "#2A2A2A" : "#666666",
          cursor: isFirst ? "default" : "pointer",
        }}
      >
        ← Prev
      </button>

      <StepPips
        steps={steps}
        activeStep={activeStep}
        onStepChange={onStepChange}
      />

      <button
        onClick={() => onStepChange(Math.min(5, activeStep + 1))}
        disabled={isLast}
        className="text-[11px] tracking-wider uppercase font-mono font-bold px-4 py-1.5 rounded border transition-all duration-150"
        style={{
          background: isLast ? "transparent" : step.color,
          borderColor: isLast ? "#222222" : step.color,
          color: isLast ? "#2A2A2A" : "#0D0D0D",
          cursor: isLast ? "default" : "pointer",
        }}
      >
        Next →
      </button>
    </div>
  );
}

export default function OutputPanel({
  steps,
  activeStep,
  step,
  prompt,
  copied,
  onCopy,
  onStepChange,
}) {
  return (
    <div className="flex-1 basis-100 flex flex-col overflow-hidden">
      <PromptHeader
        activeStep={activeStep}
        step={step}
        copied={copied}
        onCopy={onCopy}
      />
      <PromptPreview prompt={prompt} />
      <NavFooter
        steps={steps}
        activeStep={activeStep}
        step={step}
        onStepChange={onStepChange}
      />
    </div>
  );
}
