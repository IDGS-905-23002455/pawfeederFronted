export function Estrellas({ calificacion }) {
  const valor = Math.max(0, Math.min(5, Number(calificacion) || 0))

  return (
    <div className="pf-stars" role="img" aria-label={`${valor} de 5 estrellas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <i key={i} className={`bi ${i < valor ? 'bi-star-fill pf-star-on' : 'bi-star pf-star-off'}`} />
      ))}
    </div>
  )
}
