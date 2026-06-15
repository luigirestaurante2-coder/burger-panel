import { useState } from 'react'
import './ConfigView.css'

const INITIAL_CONFIG = {
  businessName: 'Burger Express',
  whatsapp: '+57 300 123 4567',
  deliveryTime: '30-40 min',
  schedule: 'Lun - Dom: 11:00 a.m. - 10:00 p.m.',
  welcomeMessage: '¡Hola! 👋 Bienvenido a Burger Express. ¿Qué se te antoja hoy?',
}

export default function ConfigView() {
  const [config, setConfig] = useState(INITIAL_CONFIG)
  const [showToast, setShowToast] = useState(false)

  const handleChange = (field, value) => {
    setConfig(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = (e) => {
    e.preventDefault()
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2500)
  }

  return (
    <main className="config-view">
      <h1 className="panel-title">Configuración</h1>

      <form className="config-form" onSubmit={handleSave}>
        <div className="form-group">
          <label htmlFor="businessName">Nombre del negocio</label>
          <input
            id="businessName"
            type="text"
            value={config.businessName}
            onChange={e => handleChange('businessName', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="whatsapp">Número de WhatsApp</label>
          <input
            id="whatsapp"
            type="text"
            value={config.whatsapp}
            onChange={e => handleChange('whatsapp', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="deliveryTime">Tiempo estimado de entrega</label>
          <input
            id="deliveryTime"
            type="text"
            value={config.deliveryTime}
            onChange={e => handleChange('deliveryTime', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="schedule">Horario de atención</label>
          <input
            id="schedule"
            type="text"
            value={config.schedule}
            onChange={e => handleChange('schedule', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="welcomeMessage">Mensaje de bienvenida del bot</label>
          <textarea
            id="welcomeMessage"
            rows="4"
            value={config.welcomeMessage}
            onChange={e => handleChange('welcomeMessage', e.target.value)}
          />
        </div>

        <button type="submit" className="save-btn">
          <i className="ti ti-device-floppy" aria-hidden="true"></i>
          Guardar cambios
        </button>
      </form>

      {showToast && (
        <div className="toast">
          <i className="ti ti-circle-check" aria-hidden="true"></i>
          Cambios guardados correctamente
        </div>
      )}
    </main>
  )
}
