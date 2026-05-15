import { useState } from "react";
import { FIELDS, STEP_HINTS, STEPS, TEMPLATES } from "../assets/data";

// ─── Sub-components ───────────────────────────────────────────────────────────

function AppHeader() {
  return (
    <header className="border-b border-neutral-900 px-8 py-5 flex items-center justify-between">
      <div>
        <p className="text-xs tracking-widest uppercase text-neutral-600 mb-1 font-mono">
          Spec-Driven Development
        </p>
        <h1 className="text-lg font-bold tracking-tight font-mono text-neutral-100">
          Agent Prompt Builder
        </h1>
      </div>
      <span className="text-xs text-neutral-700 tracking-wider font-mono">
        v1.0 · 5 STEPS
      </span>
    </header>
  );
}

function StepTab({ step, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex-1 min-w-[90px] py-3 px-4 flex flex-col items-center gap-1 text-xs tracking-wider uppercase font-mono border-b-2 transition-all duration-150"
      style={{
        background: isActive ? "#111111" : "transparent",
        borderBottomColor: isActive ? step.color : "transparent",
        color: isActive ? step.color : "#444444",
      }}
    >
      <span className="text-lg">{step.icon}</span>
      <span>
        {step.id}. {step.label}
      </span>
    </button>
  );
}

function StepNav({ steps, activeStep, onStepChange }) {
  return (
    <nav className="flex border-b border-neutral-900 overflow-x-auto">
      {steps.map((s) => (
        <StepTab
          key={s.id}
          step={s}
          isActive={activeStep === s.id}
          onClick={() => onStepChange(s.id)}
        />
      ))}
    </nav>
  );
}

function HintBanner({ step, hint }) {
  return (
    <div
      className="rounded px-4 py-3 text-xs text-neutral-500 leading-relaxed mb-6"
      style={{ background: "#111111", borderLeft: `3px solid ${step.color}` }}
    >
      <span className="mr-2" style={{ color: step.color }}>
        {step.icon}
      </span>
      {hint}
    </div>
  );
}

function FieldLabel({ children }) {
  return (
    <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-600 mb-1.5 font-mono">
      {children}
    </label>
  );
}

function FieldInput({ value, onChange, placeholder, accentColor }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-neutral-950 border border-neutral-800 rounded text-xs text-neutral-300 px-3 py-2.5 font-mono outline-none transition-colors duration-150 placeholder:text-neutral-700"
      onFocus={(e) => (e.target.style.borderColor = accentColor + "66")}
      onBlur={(e) => (e.target.style.borderColor = "")}
    />
  );
}

function FieldTextarea({ value, onChange, placeholder, tall, accentColor }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={tall ? 10 : 4}
      className="w-full bg-neutral-950 border border-neutral-800 rounded text-xs text-neutral-300 px-3 py-2.5 font-mono outline-none resize-y leading-relaxed transition-colors duration-150 placeholder:text-neutral-700"
      onFocus={(e) => (e.target.style.borderColor = accentColor + "66")}
      onBlur={(e) => (e.target.style.borderColor = "")}
    />
  );
}

function FormField({ field, value, onChange, accentColor }) {
  return (
    <div>
      <FieldLabel>{field.label}</FieldLabel>
      {field.type === "textarea" ? (
        <FieldTextarea
          value={value}
          onChange={onChange}
          placeholder={field.placeholder}
          tall={field.tall}
          accentColor={accentColor}
        />
      ) : (
        <FieldInput
          value={value}
          onChange={onChange}
          placeholder={field.placeholder}
          accentColor={accentColor}
        />
      )}
    </div>
  );
}

function ClearButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="mt-6 bg-transparent border border-neutral-800 rounded text-neutral-600 text-[11px] tracking-wider uppercase px-4 py-2 cursor-pointer font-mono hover:border-neutral-600 hover:text-neutral-400 transition-colors duration-150"
    >
      Clear Fields
    </button>
  );
}

function InputPanel({ step, fields, stepFields, onFieldChange, onClear }) {
  return (
    <div className="flex-1 basis-90 border-r border-neutral-900 overflow-y-auto px-7 py-6">
      <HintBanner step={step} hint={STEP_HINTS[step.id]} />
      <div className="flex flex-col gap-5">
        {stepFields.map((f) => (
          <FormField
            key={f.key}
            field={f}
            value={fields[f.key] || ""}
            onChange={(val) => onFieldChange(f.key, val)}
            accentColor={step.color}
          />
        ))}
      </div>
      <ClearButton onClick={onClear} />
    </div>
  );
}

function CopyButton({ copied, step, onCopy }) {
  return (
    <button
      onClick={onCopy}
      className="text-[11px] tracking-wider uppercase font-mono px-4 py-1.5 rounded border transition-all duration-150"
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

function OutputPanel({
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

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const [activeStep, setActiveStep] = useState(1);
  const [fields, setFields] = useState({ 1: {}, 2: {}, 3: {}, 4: {}, 5: {} });
  const [copied, setCopied] = useState(false);

  const step = STEPS[activeStep - 1];
  const currentFields = fields[activeStep] || {};
  const prompt = TEMPLATES[activeStep](currentFields);

  const handleFieldChange = (key, value) =>
    setFields((prev) => ({
      ...prev,
      [activeStep]: { ...prev[activeStep], [key]: value },
    }));

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () =>
    setFields((prev) => ({ ...prev, [activeStep]: {} }));

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-mono flex flex-col">
      <AppHeader />
      <StepNav
        steps={STEPS}
        activeStep={activeStep}
        onStepChange={setActiveStep}
      />
      <div className="flex flex-1 overflow-hidden flex-wrap">
        <InputPanel
          step={step}
          fields={currentFields}
          stepFields={FIELDS[activeStep]}
          onFieldChange={handleFieldChange}
          onClear={handleClear}
        />
        <OutputPanel
          steps={STEPS}
          activeStep={activeStep}
          step={step}
          prompt={prompt}
          copied={copied}
          onCopy={handleCopy}
          onStepChange={setActiveStep}
        />
      </div>
    </div>
  );
}
