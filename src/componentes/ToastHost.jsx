import { useEffect, useState } from 'react'
import { toast } from '../ui/toast.js'

const ICONOS = {
  ok: 'bi-check-circle-fill',
  error: 'bi-exclamation-circle-fill',
  info: 'bi-info-circle-fill',
  warn: 'bi-exclamation-triangle-fill',
}

export function ToastHost() {
  const [items, setItems] = useState([])

  useEffect(() => toast.subscribe((evt) => {
    if (evt.action === 'add') setItems((prev) => [...prev, evt.item].slice(-4))
    if (evt.action === 'remove') setItems((prev) => prev.filter((i) => i.id !== evt.id))
  }), [])

  if (items.length === 0) return null

  return (
    <div className="pf-toast-host" aria-live="polite" aria-atomic="true">
      {items.map((item) => (
        <div key={item.id} className={`pf-toast pf-toast-${item.tipo}`} role="status">
          <i className={`bi ${ICONOS[item.tipo] || ICONOS.info} pf-toast-icon`} aria-hidden="true"></i>
          <div className="pf-toast-msg">{item.mensaje}</div>
          <button type="button" className="pf-toast-close" onClick={() => toast.remove(item.id)} aria-label="Cerrar">
            <i className="bi bi-x"></i>
          </button>
        </div>
      ))}
    </div>
  )
}
