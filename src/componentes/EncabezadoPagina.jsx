export function EncabezadoPagina({ etiqueta, titulo, descripcion, ancho = 600 }) {
  return (
    <section className="pf-page-hero">
      <div className="pf-page-hero-bg" aria-hidden="true" />
      <div className="container-xl position-relative">
        <span className="pf-badge mb-3">{etiqueta}</span>
        <h1 className="display-5 fw-bold mb-3" style={{ color: 'var(--pf-navy)' }}>{titulo}</h1>
        <p className="fs-5 mb-0" style={{ maxWidth: ancho, color: '#4f647a' }}>
          {descripcion}
        </p>
      </div>
    </section>
  )
}
