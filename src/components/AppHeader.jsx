export default function AppHeader() {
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
