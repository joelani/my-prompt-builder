import { useState } from "react";
import { FIELDS, STEPS, TEMPLATES } from "../assets/data";
import AppHeader from "./AppHeader";
import StepNav from "./StepNav";
import InputPanel from "./InputPanel";
import OutputPanel from "./OutputPanel";

// ─── Sub-components ───────────────────────────────────────────────────────────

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
