const ICONOS = {
  ok: 'bi-check-circle-fill',
  error: 'bi-exclamation-circle-fill',
  warn: 'bi-exclamation-triangle-fill',
  info: 'bi-info-circle-fill',
}

export function PanelAlerta({ tipo = 'ok', children }) {
  const t = ['ok', 'error', 'warn', 'info'].includes(tipo) ? tipo : 'ok'
  return (
    <div className={`pf-alert pf-alert-${t}`} role="alert">
      <i className={`bi ${ICONOS[t]} pf-alert-icon`} aria-hidden="true"></i>
      <div className="pf-alert-body">{children}</div>
    </div>
  )
}
