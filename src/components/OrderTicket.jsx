import './OrderTicket.css'

const STATUS_CONFIG = {
  'Nuevo':         { color: '#FF4D00', bg: 'rgba(255,77,0,0.12)',    next: 'En preparación', nextLabel: 'Iniciar preparación' },
  'En preparación':{ color: '#F5C518', bg: 'rgba(245,197,24,0.12)',  next: 'En camino',       nextLabel: 'Salió a domicilio' },
  'En camino':     { color: '#4EA8DE', bg: 'rgba(78,168,222,0.12)',  next: 'Entregado',       nextLabel: 'Marcar entregado' },
  'Entregado':     { color: '#39D353', bg: 'rgba(57,211,83,0.12)',   next: null,              nextLabel: null },
}

const formatCOP = (n) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n)

const timeAgo = (isoString) => {
  const diff = Math.floor((Date.now() - new Date(isoString)) / 60000)
  if (diff < 1) return 'Ahora mismo'
  if (diff === 1) return 'Hace 1 min'
  if (diff < 60) return `Hace ${diff} min`
  return `Hace ${Math.floor(diff / 60)}h`
}

export default function OrderTicket({ order, onUpdateStatus }) {
  const status = order.field_estado || 'Nuevo'
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG['Nuevo']
  const orderNum = String(order.id).padStart(2, '0')

  return (
    <div className="ticket" style={{ '--status-color': cfg.color, '--status-bg': cfg.bg }}>
      <div className="ticket-stripe"></div>

      <div className="ticket-inner">
        <div className="ticket-header">
          <span className="ticket-num">#{orderNum}</span>
          <span className="ticket-time">{timeAgo(order.field_hora)}</span>
        </div>

        <div className="ticket-client">{order.field_cliente}</div>

        <div className="ticket-items">{order.field_items}</div>

        <div className="ticket-address">
          <i className="ti ti-map-pin" aria-hidden="true"></i>
          {order.field_direccion}
        </div>

        <div className="ticket-divider"></div>

        <div className="ticket-footer">
          <div className="ticket-meta">
            <span className="status-badge" style={{ color: cfg.color, background: cfg.bg }}>
              {status}
            </span>
            <span className="pay-method">
              <i className="ti ti-credit-card" aria-hidden="true"></i>
              {order.field_pago}
            </span>
          </div>
          <div className="ticket-total">{formatCOP(order.field_total)}</div>
        </div>

        {cfg.next && (
          <button
            className="advance-btn"
            onClick={() => onUpdateStatus(order.id, cfg.next)}
          >
            {cfg.nextLabel}
            <i className="ti ti-arrow-right" aria-hidden="true"></i>
          </button>
        )}
      </div>
    </div>
  )
}
