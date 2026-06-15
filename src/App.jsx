import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar.jsx'
import OrdersPanel from './components/OrdersPanel.jsx'
import SalesView from './components/SalesView.jsx'
import MenuView from './components/MenuView.jsx'
import ConfigView from './components/ConfigView.jsx'
import './App.css'

// ─── CONFIG BASEROW ───────────────────────────────────────────────
// TODO: reemplaza estos valores antes de conectar
const BASEROW_URL = 'https://api.baserow.io/api/database/rows/table/'
const BASEROW_TABLE_ID = 'TU_TABLE_ID'
const BASEROW_TOKEN = 'TU_TOKEN'
// ──────────────────────────────────────────────────────────────────

const MOCK_ORDERS = [
  { id: 1, field_cliente: 'Carlos M.', field_items: '2x Smash Burger + 1x Papas medianas', field_total: 42000, field_pago: 'Nequi', field_estado: 'Nuevo', field_direccion: 'Calle 45 #12-30', field_hora: new Date(Date.now() - 3 * 60000).toISOString() },
  { id: 2, field_cliente: 'Laura P.', field_items: '1x Doble Queso + 1x Gaseosa', field_total: 28000, field_pago: 'Efectivo', field_estado: 'En preparación', field_direccion: 'Carrera 8 #22-15', field_hora: new Date(Date.now() - 12 * 60000).toISOString() },
  { id: 3, field_cliente: 'Andrés R.', field_items: '3x Chicken Burger + 2x Papas grandes', field_total: 75000, field_pago: 'Daviplata', field_estado: 'En camino', field_direccion: 'Av. 30 #5-60', field_hora: new Date(Date.now() - 28 * 60000).toISOString() },
  { id: 4, field_cliente: 'María F.', field_items: '1x Smash Burger', field_total: 22000, field_pago: 'Nequi', field_estado: 'Entregado', field_direccion: 'Calle 12 #7-90', field_hora: new Date(Date.now() - 55 * 60000).toISOString() },
]

const USE_MOCK = true // Cambia a false cuando conectes Baserow

export default function App() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [view, setView] = useState('orders')

  const fetchOrders = async () => {
    if (USE_MOCK) {
      setOrders(MOCK_ORDERS)
      setLoading(false)
      setLastUpdated(new Date())
      return
    }
    try {
      const res = await fetch(
        `${BASEROW_URL}${BASEROW_TABLE_ID}/?user_field_names=true&order_by=-field_hora`,
        { headers: { Authorization: `Token ${BASEROW_TOKEN}` } }
      )
      const data = await res.json()
      setOrders(data.results || [])
      setLastUpdated(new Date())
    } catch (err) {
      console.error('Error cargando pedidos:', err)
    } finally {
      setLoading(false)
    }
  }

  const updateOrderStatus = async (orderId, newStatus) => {
    // Optimistic update
    setOrders(prev =>
      prev.map(o => o.id === orderId ? { ...o, field_estado: newStatus } : o)
    )
    if (USE_MOCK) return

    try {
      await fetch(`${BASEROW_URL}${BASEROW_TABLE_ID}/${orderId}/?user_field_names=true`, {
        method: 'PATCH',
        headers: {
          Authorization: `Token ${BASEROW_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ field_estado: newStatus }),
      })
    } catch (err) {
      console.error('Error actualizando estado:', err)
      fetchOrders()
    }
  }

  useEffect(() => {
    fetchOrders()
    const interval = setInterval(fetchOrders, 30000)
    return () => clearInterval(interval)
  }, [])

  const stats = {
    total: orders.length,
    revenue: orders.reduce((sum, o) => sum + (o.field_total || 0), 0),
    delivered: orders.filter(o => o.field_estado === 'Entregado').length,
    active: orders.filter(o => o.field_estado !== 'Entregado').length,
  }

  return (
    <div className="app-layout">
      <Sidebar
        stats={stats}
        lastUpdated={lastUpdated}
        onRefresh={fetchOrders}
        view={view}
        onChangeView={setView}
      />
      {view === 'orders' && (
        <OrdersPanel
          orders={orders}
          loading={loading}
          onUpdateStatus={updateOrderStatus}
        />
      )}
      {view === 'sales' && <SalesView orders={orders} />}
      {view === 'menu' && <MenuView />}
      {view === 'config' && <ConfigView />}
    </div>
  )
}
