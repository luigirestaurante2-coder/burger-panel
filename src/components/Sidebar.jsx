import './Sidebar.css'

const formatCOP = (n) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n)

const formatTime = (date) => {
  if (!date) return '—'
  return date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })
}

const NAV_ITEMS = [
  { key: 'orders', label: 'Pedidos', icon: 'ti-receipt' },
  { key: 'sales', label: 'Ventas', icon: 'ti-chart-bar' },
  { key: 'menu', label: 'Menú', icon: 'ti-menu-2' },
  { key: 'config', label: 'Config', icon: 'ti-settings' },
]

export default function Sidebar({ stats, lastUpdated, onRefresh, view, onChangeView }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        BURGER<br /><span>EXPRESS</span>
      </div>

      <div className="sidebar-stats">
        <div className="stat-card orange">
          <div className="stat-label">Pedidos hoy</div>
          <div className="stat-value">{stats.total}</div>
          <div className="stat-sub">de ~30 esperados</div>
        </div>

        <div className="stat-card yellow">
          <div className="stat-label">Ingresos hoy</div>
          <div className="stat-value">{formatCOP(stats.revenue)}</div>
          <div className="stat-sub">COP</div>
        </div>

        <div className="stat-card green">
          <div className="stat-label">Entregados</div>
          <div className="stat-value">{stats.delivered}</div>
          <div className="stat-sub">{stats.active} activos ahora</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(item => (
          <div
            key={item.key}
            className={`nav-item ${view === item.key ? 'active' : ''}`}
            onClick={() => onChangeView(item.key)}
          >
            <i className={`ti ${item.icon}`} aria-hidden="true"></i>
            {item.label}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="refresh-btn" onClick={onRefresh}>
          <i className="ti ti-refresh" aria-hidden="true"></i>
          Actualizar
        </button>
        {lastUpdated && (
          <div className="last-update">
            Actualizado {formatTime(lastUpdated)}
          </div>
        )}
      </div>
    </aside>
  )
}
