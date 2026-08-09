function SectionIcon({ type }) {
  const symbols = {
    building: "🏢",
    projects: "💼",
  };

  if (!symbols[type]) return null;

  return (
    <span className="section-heading-emoji" aria-hidden="true">{symbols[type]}</span>
  );
}

export default function SectionHeader({ title, icon }) {
  return (
    <div className="mb-6 sm:mb-7">
      <h2 className="flex max-w-3xl items-center gap-2.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        <span>{title}</span>
        <SectionIcon type={icon} />
      </h2>
    </div>
  );
}
