function StepTab({ step, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex-1 min-w-22.5 py-3 px-4 flex flex-col items-center gap-1 text-xs tracking-wider uppercase font-mono border-b-2 transition-all duration-150"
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

export default function StepNav({ steps, activeStep, onStepChange }) {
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
