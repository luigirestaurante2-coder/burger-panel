import { useState } from 'react'
import './MenuView.css'

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Smash Burger', category: 'Hamburguesas', price: 22000, available: true },
  { id: 2, name: 'Doble Queso', category: 'Hamburguesas', price: 28000, available: true },
  { id: 3, name: 'Chicken Burger', category: 'Hamburguesas', price: 25000, available: true },
  { id: 4, name: 'Papas medianas', category: 'Acompañamientos', price: 8000, available: true },
  { id: 5, name: 'Papas grandes', category: 'Acompañamientos', price: 12000, available: true },
  { id: 6, name: 'Gaseosa', category: 'Bebidas', price: 5000, available: true },
]

const formatCOP = (n) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n)

export default function MenuView() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS)
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')

  const toggleAvailability = (id) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, available: !p.available } : p))
  }

  const startEdit = (product) => {
    setEditingId(product.id)
    setEditValue(String(product.price))
  }

  const saveEdit = (id) => {
    const value = parseInt(editValue, 10)
    if (!isNaN(value) && value >= 0) {
      setProducts(prev => prev.map(p => p.id === id ? { ...p, price: value } : p))
    }
    setEditingId(null)
  }

  return (
    <main className="menu-view">
      <h1 className="panel-title">Menú</h1>

      <div className="menu-list">
        {products.map(product => (
          <div className={`menu-row ${!product.available ? 'unavailable' : ''}`} key={product.id}>
            <div className="menu-info">
              <span className="menu-name">{product.name}</span>
              <span className="menu-category">{product.category}</span>
            </div>

            <div className="menu-price">
              {editingId === product.id ? (
                <input
                  className="price-input"
                  type="number"
                  min="0"
                  autoFocus
                  value={editValue}
                  onChange={e => setEditValue(e.target.value)}
                  onBlur={() => saveEdit(product.id)}
                  onKeyDown={e => e.key === 'Enter' && saveEdit(product.id)}
                />
              ) : (
                <button className="price-btn" onClick={() => startEdit(product)}>
                  {formatCOP(product.price)}
                  <i className="ti ti-pencil" aria-hidden="true"></i>
                </button>
              )}
            </div>

            <div className="menu-toggle">
              <span className={`availability-label ${product.available ? 'on' : 'off'}`}>
                {product.available ? 'Disponible' : 'Agotado'}
              </span>
              <button
                className={`toggle-switch ${product.available ? 'on' : 'off'}`}
                onClick={() => toggleAvailability(product.id)}
                aria-label={`Cambiar disponibilidad de ${product.name}`}
                aria-pressed={product.available}
              >
                <span className="toggle-knob"></span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
