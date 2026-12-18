import './NavTabs.css'

// Navegación lateral (solo escritorio). La versión móvil usa MobileBottomNav.
const iconProps = {
  viewBox: '0 0 24 24',
  width: 18,
  height: 18,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true
}

const TABS = [
  {
    id: 'overview',
    label: 'Visión General',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="12" width="4" height="9" rx="1"/>
        <rect x="10" y="7" width="4" height="14" rx="1"/>
        <rect x="17" y="3" width="4" height="18" rx="1"/>
      </svg>
    )
  },
  {
    id: 'budget',
    label: 'Presupuesto',
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="5" width="20" height="15" rx="2"/>
        <path d="M2 10h20"/>
        <circle cx="16" cy="15" r="1.5" fill="currentColor" stroke="none"/>
      </svg>
    )
  },
  {
    id: 'cashflow',
    label: 'Flujo',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3v18"/>
        <path d="M7 8l5-5 5 5"/>
        <path d="M7 16l5 5 5-5"/>
      </svg>
    )
  },
  {
    id: 'accounts',
    label: 'Cuentas',
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <path d="M2 10h20"/>
        <path d="M6 15h4"/>
        <path d="M14 15h2"/>
      </svg>
    )
  },
  {
    id: 'trends',
    label: 'Tendencias',
    icon: (
      <svg {...iconProps}>
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
        <polyline points="16 7 22 7 22 13"/>
      </svg>
    )
  },
  {
    id: 'calendar',
    label: 'Calendario',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="4" width="18" height="18" rx="2"/>
        <path d="M3 9h18"/>
        <path d="M8 2v4"/>
        <path d="M16 2v4"/>
        <circle cx="8" cy="14" r="1" fill="currentColor" stroke="none"/>
        <circle cx="12" cy="14" r="1" fill="currentColor" stroke="none"/>
        <circle cx="16" cy="14" r="1" fill="currentColor" stroke="none"/>
      </svg>
    )
  }
]

const LockIcon = ({ locked }) => (
  <svg {...iconProps} width={16} height={16}>
    <rect x="5" y="11" width="14" height="10" rx="2"/>
    {locked ? <path d="M8 11V7a4 4 0 0 1 8 0v4"/> : <path d="M8 11V7a4 4 0 0 1 7.5-2"/>}
  </svg>
)

export default function NavTabs({ activeTab, onTabChange, locked = true, onToggleLock, onAddExpense }) {
  return (
    <nav className="side-nav" aria-label="Secciones">
      <div className="side-nav-header">
        <p className="side-nav-title">Secciones</p>
        {onToggleLock && (
          <button
            type="button"
            className={`side-nav-lock ${locked ? 'is-locked' : ''}`}
            onClick={onToggleLock}
            aria-pressed={locked}
            title={locked ? 'Desbloquear: ocultar el menú (se abre al pasar el mouse)' : 'Bloquear: dejar el menú siempre visible'}
          >
            <LockIcon locked={locked} />
          </button>
        )}
      </div>

      {onAddExpense && (
        <button type="button" className="side-nav-add" onClick={onAddExpense} title="Agregar gasto">
          <span className="side-nav-icon">
            <svg {...iconProps}><path d="M12 5v14M5 12h14"/></svg>
          </span>
          <span className="side-nav-label">Agregar gasto</span>
        </button>
      )}

      <ul className="side-nav-list">
        {TABS.map(tab => {
          const isActive = activeTab === tab.id
          return (
            <li key={tab.id}>
              <button
                type="button"
                className={`side-nav-btn ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onTabChange(tab.id)}
                title={tab.label}
              >
                <span className="side-nav-icon">{tab.icon}</span>
                <span className="side-nav-label">{tab.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
