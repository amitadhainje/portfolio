const NAV_ITEMS = [
  { id: 'home',     label: 'HOME' },
  { id: 'about',    label: 'ABOUT ME' },
  { id: 'skills',   label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'contact',  label: 'CONTACT' },
];

export default function SideNav({ active }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="side-panel">
      <ul className="side-panel-list">
        {NAV_ITEMS.map(({ id, label }) => (
          <li key={id}>
            <button
              className={`side-panel-item ${active === id ? 'active' : ''}`}
              onClick={() => scrollTo(id)}
              aria-label={label}
            >
              <span className="side-panel-arrow">›</span>
              <span className="side-panel-label">{label}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="side-panel-bottom">
        <div className="side-panel-vline" />
        <span className="side-panel-email">dhainje63@gmail.com</span>
      </div>
    </nav>
  );
}
