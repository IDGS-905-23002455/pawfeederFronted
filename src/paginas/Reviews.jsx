import { EncabezadoPagina } from '../componentes/EncabezadoPagina.jsx'
import { ErrorCampo } from '../componentes/ErrorCampo.jsx'
import { TarjetaOpinion } from '../componentes/TarjetaOpinion.jsx'
import { useOpiniones } from '../hooks/useOpiniones.js'

const ETIQUETAS_CALIFICACION = {
  1: 'Pésimo',
  2: 'Malo',
  3: 'Regular',
  4: 'Bueno',
  5: 'Excelente',
}

function SelectorEstrellas({ valor, onChange }) {
  return (
    <div className="pf-star-picker" role="radiogroup" aria-label="Calificación de 1 a 5 estrellas">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          type="button"
          key={n}
          role="radio"
          aria-checked={valor === n}
          aria-label={`${n} ${n === 1 ? 'estrella' : 'estrellas'}`}
          className={`pf-star-btn${n <= valor ? ' activa' : ''}`}
          onClick={() => onChange({ target: { value: n } })}
        >
          <i className={`bi ${n <= valor ? 'bi-star-fill' : 'bi-star'}`} />
        </button>
      ))}
      <span className="pf-star-picker-label">{ETIQUETAS_CALIFICACION[valor]}</span>
    </div>
  )
}

export default function Reviews() {
  const { opiniones, cargando, errorCarga, form, cambiar, marcar, error, enviando, mensaje, enviar, recargar } =
    useOpiniones()

  return (
    <>
      <EncabezadoPagina
        etiqueta="Comunidad"
        titulo="Comentarios de clientes"
        descripcion="Conoce las experiencias reales de quienes ya confían en PawFeeder para cuidar a sus mascotas."
        ancho={620}
      />

      <section className="pf-section pf-reviews-section">
        <div className="container-xl">
          <div className="pf-review-summary mb-5">
            <div className="pf-review-summary-ring" aria-hidden="true">
              <span>95%</span>
            </div>
            <div className="pf-review-summary-copy">
              <span className="pf-section-label">Satisfacción</span>
              <h2 className="fw-bold mb-2">Nuestros clientes confirman que PawFeeder cumple</h2>
              <p className="text-muted mb-0">
                El 95% reporta una mejora en la puntualidad de la alimentación de sus mascotas.
              </p>
            </div>
            <div className="pf-review-summary-photo">
              <img src="/imagenes/demo-pets.jpg" alt="" loading="lazy" />
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-4">
              <div className="pf-card pf-review-form-card h-100">
                <div className="pf-review-form-head mb-4">
                  <span className="pf-icon"><i className="bi bi-pencil-square" /></span>
                  <div>
                    <h5 className="fw-bold mb-1">Déjanos tu Opinión</h5>
                    <p className="text-muted small mb-0">Tu experiencia ayuda a otros dueños.</p>
                  </div>
                </div>

                <form onSubmit={enviar} noValidate>
                  <div className="mb-3">
                    <label className="form-label fw-semibold small" htmlFor="op-nombre">Tu nombre</label>
                    <input
                      id="op-nombre"
                      type="text"
                      className={`form-control pf-input${error('nombreUsuario') ? ' is-invalid' : ''}`}
                      placeholder="Ej. Ana o Carlos"
                      value={form.nombreUsuario}
                      onChange={cambiar('nombreUsuario')}
                      onBlur={marcar('nombreUsuario')}
                    />
                    <ErrorCampo>{error('nombreUsuario')}</ErrorCampo>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold small" htmlFor="op-mascota">Tu mascota</label>
                    <input
                      id="op-mascota"
                      type="text"
                      className={`form-control pf-input${error('detallesMascota') ? ' is-invalid' : ''}`}
                      placeholder="Ej. Labrador Max o Luna"
                      value={form.detallesMascota}
                      onChange={cambiar('detallesMascota')}
                      onBlur={marcar('detallesMascota')}
                    />
                    <ErrorCampo>{error('detallesMascota')}</ErrorCampo>
                  </div>

                  <div className="mb-3">
                    <span className="form-label fw-semibold small d-block">Calificación</span>
                    <SelectorEstrellas valor={form.calificacion} onChange={cambiar('calificacion')} />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold small" htmlFor="op-comentario">Tu comentario</label>
                    <textarea
                      id="op-comentario"
                      className={`form-control pf-input${error('comentario') ? ' is-invalid' : ''}`}
                      rows="4"
                      maxLength={300}
                      placeholder="Cuéntanos tu experiencia con PawFeeder..."
                      value={form.comentario}
                      onChange={cambiar('comentario')}
                      onBlur={marcar('comentario')}
                    />
                    <div className="pf-review-counter">{form.comentario.length}/300</div>
                    <ErrorCampo>{error('comentario')}</ErrorCampo>
                  </div>

                  {mensaje && (
                    <div className={`pf-review-message ${mensaje.tipo === 'success' ? 'ok' : 'error'}`}>
                      <i className={`bi ${mensaje.tipo === 'success' ? 'bi-check-circle' : 'bi-exclamation-circle'}`} />
                      <span>{mensaje.texto}</span>
                    </div>
                  )}

                  <button type="submit" className="btn-pf pf-review-submit w-100" disabled={enviando}>
                    <i className="bi bi-send me-2" />
                    {enviando ? 'Publicando...' : 'Publicar comentario'}
                  </button>
                </form>
              </div>
            </div>

            <div className="col-lg-8">
              <div className="pf-review-list-head mb-4">
                <div>
                  <span className="pf-section-label">Comunidad</span>
                  <h3 className="fw-bold mb-1">Comentarios de la Comunidad</h3>
                </div>
                <span className="pf-review-count"><i className="bi bi-chat-square-dots me-2" />{opiniones.length}</span>
              </div>

              {cargando && (
                <div className="pf-empty-state">
                  <div className="pf-empty-icon"><i className="bi bi-arrow-repeat" /></div>
                  <div className="pf-empty-title">Cargando comentarios</div>
                  <p className="pf-empty-text">Consultando las opiniones publicadas.</p>
                </div>
              )}

              {!cargando && errorCarga && (
                <div className="pf-empty-state">
                  <div className="pf-empty-icon"><i className="bi bi-exclamation-triangle" /></div>
                  <div className="pf-empty-title">No se pudieron cargar los comentarios</div>
                  <p className="pf-empty-text">{errorCarga}</p>
                  <button type="button" className="btn-pf-outline btn-sm mt-3" onClick={recargar}>
                    <i className="bi bi-arrow-clockwise me-2" />
                    Reintentar
                  </button>
                </div>
              )}

              {!cargando && !errorCarga && opiniones.length === 0 && (
                <div className="pf-empty-state">
                  <div className="pf-empty-icon"><i className="bi bi-chat-square-dots" /></div>
                  <div className="pf-empty-title">Todavía no hay comentarios</div>
                  <p className="pf-empty-text">Sé la primera persona en compartir su experiencia.</p>
                </div>
              )}

              <div className="row g-3">
                {opiniones.map((op, i) => (
                  <div className="col-md-6" key={`${op.id ?? i}-${op.nombreUsuario}`}>
                    <TarjetaOpinion opinion={op} indice={i} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
