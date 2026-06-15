import { useState } from 'react'
import OrderTicket from './OrderTicket.jsx'
import './OrdersPanel.css'

const FILTERS = [
  { key: 'all', label: 'Todos' },
  { key: 'Nuevo', label: 'Nuevos' },
  { key: 'En preparación', label: 'Preparando' },
  { key: 'En camino', label: 'En camino' },
  { key: 'Entregado', label: 'Entregados' },
]

export default function OrdersPanel({ orders, loading, onUpdateStatus }) {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? orders
    : orders.filter(o => o.field_estado === filter)

  const newCount = orders.filter(o => o.field_estado === 'Nuevo').length

  return (
    <main className="orders-panel">
      <div className="panel-header">
        <div className="panel-title-row">
          <h1 className="panel-title">
            Pedidos en curso
            {newCount > 0 && <span className="new-badge">{newCount} nuevo{newCount > 1 ? 's' : ''}</span>}
          </h1>
          <div className="live-indicator">
            <span className="live-dot"></span>
            En vivo
          </div>
        </div>

        <div className="filter-row">
          {FILTERS.map(f => (
            <button
              key={f.key}
              className={`filter-chip ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
              {f.key !== 'all' && (
                <span className="filter-count">
                  {orders.filter(o => o.field_estado === f.key).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="orders-grid">
        {loading ? (
          <div className="empty-state">
            <i className="ti ti-loader" style={{ fontSize: 32, display: 'block', marginBottom: 8 }}></i>
            Cargando pedidos...
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <i className="ti ti-mood-happy" style={{ fontSize: 32, display: 'block', marginBottom: 8 }}></i>
            Sin pedidos en este estado
          </div>
        ) : (
          filtered.map(order => (
            <OrderTicket
              key={order.id}
              order={order}
              onUpdateStatus={onUpdateStatus}
            />
          ))
        )}
      </div>
    </main>
  )
}
