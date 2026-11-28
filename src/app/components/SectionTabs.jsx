/** Section navigation tabs, one per tool. */
export default function SectionTabs({ v }) {
  return (
    <nav
      className="wrap no-print"
      aria-label="Sections"
      style={{ paddingTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}
    >
      {v.tabs.map((t, tI) => (
        <button key={t.id ?? tI} type="button" className={t.cls} aria-current={t.current} onClick={t.go}>
          <span className="dot" />
          <span>{t.label}</span>
          <span className="meta mono">{t.meta}</span>
        </button>
      ))}
    </nav>
  );
}
