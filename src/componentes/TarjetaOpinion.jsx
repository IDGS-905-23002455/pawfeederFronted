import { Estrellas } from './Estrellas.jsx'

function obtenerIniciales(nombre) {
  const partes = String(nombre || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)

  if (!partes.length) return '?'

  return partes
    .slice(0, 2)
    .map((palabra) => palabra[0])
    .join('')
    .toUpperCase()
}

export function TarjetaOpinion({ opinion, indice = 0 }) {
  const iniciales = obtenerIniciales(opinion.nombreUsuario)

  return (
    <div className="pf-card pf-review-card h-100">
      <div className="pf-review-card-head">
        <span
          className={`pf-review-avatar pf-avatar-${indice % 4}`}
          style={{ '--pf-avatar-delay': `${(indice % 3) * 0.35}s` }}
        >
          <span className="pf-avatar-face">{iniciales}</span>
          <span className="pf-avatar-status" aria-hidden="true" />
        </span>
        <div className="pf-review-card-meta">
          <h6 className="fw-bold mb-0">{opinion.nombreUsuario}</h6>
          <p className="text-secondary small mb-1">{opinion.detallesMascota}</p>
          <span className="pf-review-date"><i className="bi bi-calendar3 me-1" />{opinion.fecha}</span>
        </div>
      </div>

      <Estrellas calificacion={Number(opinion.calificacion)} />

      <p className="pf-review-comment mb-0">{opinion.comentario}</p>
    </div>
  )
}
