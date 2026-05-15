import { STEP_HINTS } from "../assets/data";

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

export default function InputPanel({
  step,
  fields,
  stepFields,
  onFieldChange,
  onClear,
}) {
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
