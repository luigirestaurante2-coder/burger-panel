import './SalesView.css'

const PRODUCT_PRICES = {
  'Smash Burger': 22000,
  'Doble Queso': 28000,
  'Chicken Burger': 25000,
  'Papas medianas': 8000,
  'Papas grandes': 12000,
  'Gaseosa': 5000,
}

const OPERATING_HOURS = Array.from({ length: 12 }, (_, i) => 11 + i) // 11h a 22h

const formatCOP = (n) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n)

const parseItems = (itemsString) => {
  if (!itemsString) return []
  return itemsString.split('+').map(part => {
    const match = part.trim().match(/^(\d+)\s*x\s*(.+)$/i)
    if (!match) return null
    return { qty: parseInt(match[1], 10), name: match[2].trim() }
  }).filter(Boolean)
}

export default function SalesView({ orders }) {
  const totalOrders = orders.length
  const totalRevenue = orders.reduce((sum, o) => sum + (o.field_total || 0), 0)
  const avgTicket = totalOrders > 0 ? totalRevenue / totalOrders : 0
  const activeOrders = orders.filter(o => o.field_estado !== 'Entregado').length

  const hourCounts = OPERATING_HOURS.map(h =>
    orders.filter(o => new Date(o.field_hora).getHours() === h).length
  )
  const maxHourCount = Math.max(...hourCounts, 1)

  const productMap = {}
  orders.forEach(o => {
    parseItems(o.field_items).forEach(({ qty, name }) => {
      if (!productMap[name]) productMap[name] = { name, qty: 0, revenue: 0 }
      productMap[name].qty += qty
      productMap[name].revenue += qty * (PRODUCT_PRICES[name] || 0)
    })
  })
  const products = Object.values(productMap).sort((a, b) => b.revenue - a.revenue)
  const totalProductRevenue = products.reduce((sum, p) => sum + p.revenue, 0) || 1

  return (
    <main className="sales-view">
      <h1 className="panel-title">Ventas</h1>

      <div className="sales-cards">
        <div className="stat-card orange">
          <div className="stat-label">Pedidos del día</div>
          <div className="stat-value">{totalOrders}</div>
        </div>
        <div className="stat-card yellow">
          <div className="stat-label">Ingresos totales</div>
          <div className="stat-value">{formatCOP(totalRevenue)}</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Ticket promedio</div>
          <div className="stat-value">{formatCOP(avgTicket)}</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-label">Pedidos activos</div>
          <div className="stat-value">{activeOrders}</div>
        </div>
      </div>

      <section className="sales-section">
        <h2 className="section-title">Pedidos por hora</h2>
        <div className="hour-chart">
          {OPERATING_HOURS.map((h, i) => (
            <div className="hour-bar-col" key={h}>
              <div className="hour-bar-track">
                <div
                  className="hour-bar"
                  style={{ height: `${(hourCounts[i] / maxHourCount) * 100}%` }}
                >
                  {hourCounts[i] > 0 && <span className="hour-bar-count">{hourCounts[i]}</span>}
                </div>
              </div>
              <span className="hour-label">{h}h</span>
            </div>
          ))}
        </div>
      </section>

      <section className="sales-section">
        <h2 className="section-title">Productos más vendidos</h2>
        {products.length === 0 ? (
          <div className="empty-state">Sin ventas registradas</div>
        ) : (
          <div className="product-ranking">
            {products.map((p, i) => {
              const share = (p.revenue / totalProductRevenue) * 100
              return (
                <div className="product-row" key={p.name}>
                  <div className="product-rank">#{i + 1}</div>
                  <div className="product-info">
                    <div className="product-name-row">
                      <span className="product-name">{p.name}</span>
                      <span className="product-qty">{p.qty} vendidos</span>
                    </div>
                    <div className="product-bar-track">
                      <div className="product-bar" style={{ width: `${share}%` }}></div>
                    </div>
                    <span className="product-share">{share.toFixed(1)}% de las ventas</span>
                  </div>
                  <div className="product-revenue">{formatCOP(p.revenue)}</div>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}
