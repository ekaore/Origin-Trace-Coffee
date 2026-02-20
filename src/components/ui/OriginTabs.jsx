function OriginTabs({ origins, activeIndex, onSelect }) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-12 border-b border-border/30 pb-0">
      {origins.map((origin, i) => (
        <button
          key={i}
          className={`origin-tab text-sm font-display tracking-wide ${i === activeIndex ? 'active text-soil' : 'text-muted'}`}
          onClick={() => onSelect(i)}
          role="tab"
          aria-selected={i === activeIndex}
        >
          {origin.name}
        </button>
      ))}
    </div>
  );
}

export default OriginTabs;
