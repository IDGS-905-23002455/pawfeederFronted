import { Link } from 'react-router-dom'
import { EncabezadoPagina } from '../componentes/EncabezadoPagina.jsx'
import { ASUNTOS, CORREO_SOPORTE } from '../datos/contacto.js'
import { useContacto } from '../hooks/useContacto.js'

const CANALES = [
  {
    icono: 'bi bi-envelope',
    titulo: 'Correo electrónico',
    texto: 'Respuesta en menos de 24 horas.',
    enlace: `mailto:${CORREO_SOPORTE}`,
    etiqueta: CORREO_SOPORTE,
  },
  {
    icono: 'bi bi-github',
    titulo: 'GitHub',
    texto: 'Reporta bugs o contribuye al proyecto.',
    enlace: 'https://github.com/pawfeeder',
    etiqueta: 'github.com/pawfeeder',
    externo: true,
  },
  {
    icono: 'bi bi-journal-text',
    titulo: 'Manual de uso',
    texto: 'Antes de escribirnos, revisa la documentación.',
    enlace: '/manual',
    etiqueta: 'Ver manual',
    interna: true,
  },
]

export default function Contacto() {
  const { form, cambiar, enviar } = useContacto()

  return (
    <>
      <EncabezadoPagina
        etiqueta="Soporte"
        titulo="Contáctanos"
        descripcion="¿Tienes dudas, sugerencias o encontraste un problema? Escríbenos y te responderemos a la brevedad."
        ancho={560}
      />

      <section className="pf-section pf-contact-section">
        <div className="container-xl">
          <div className="row g-4">
            <div className="col-lg-5">
              <div className="pf-contact-intro mb-4">
                <span className="pf-section-label">Canales de atención</span>
                <h2 className="fw-bold mb-2">Estamos para ayudarte</h2>
                <p className="text-muted mb-0">Elige el canal que te resulte más cómodo.</p>
              </div>

              <div className="pf-contact-photo mb-4">
                <img src="/imagenes/demo-cta-dog.jpg" alt="Mascota feliz" loading="lazy" />
                <div className="pf-contact-photo-copy">
                  <span>Soporte PawFeeder</span>
                  <strong>Tu mascota merece quedarse tranquila.</strong>
                </div>
              </div>

              <div className="pf-contact-channels">
                {CANALES.map((canal) => {
                  const contenido = (
                    <>
                      <span className="pf-icon flex-shrink-0"><i className={`bi ${canal.icono}`} /></span>
                      <span className="pf-contact-channel-copy">
                        <strong className="d-block">{canal.titulo}</strong>
                        <small className="d-block text-muted">{canal.texto}</small>
                        <span className="pf-contact-channel-link">{canal.etiqueta}</span>
                      </span>
                    </>
                  )

                  return (
                    <div className="pf-card pf-contact-channel" key={canal.titulo}>
                      {canal.interna ? (
                        <Link to={canal.enlace} className="pf-contact-channel-link-wrap">
                          {contenido}
                        </Link>
                      ) : (
                        <a
                          href={canal.enlace}
                          className="pf-contact-channel-link-wrap"
                          {...(canal.externo ? { target: '_blank', rel: 'noreferrer' } : {})}
                        >
                          {contenido}
                        </a>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="col-lg-7">
              <div className="pf-card pf-contact-form-card">
                <div className="pf-contact-form-head mb-4">
                  <span className="pf-icon"><i className="bi bi-send" /></span>
                  <div>
                    <span className="pf-section-label">Formulario</span>
                    <h4 className="fw-bold mb-1">Envíanos un mensaje</h4>
                    <p className="text-muted small mb-0">Cuéntanos en qué podemos ayudarte.</p>
                  </div>
                </div>

                <div className="pf-contact-hint mb-4">
                  <i className="bi bi-info-circle" />
                  <span>Al enviar se abrirá tu aplicación de correo con el mensaje ya redactado.</span>
                </div>

                <form onSubmit={enviar}>
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <label className="form-label fw-semibold small" htmlFor="ct-nombre">Nombre</label>
                      <input
                        id="ct-nombre"
                        type="text"
                        name="nombre"
                        className="form-control pf-input"
                        placeholder="Tu nombre"
                        value={form.nombre}
                        onChange={cambiar('nombre')}
                        required
                      />
                    </div>
                    <div className="col-sm-6">
                      <label className="form-label fw-semibold small" htmlFor="ct-email">Correo electrónico</label>
                      <input
                        id="ct-email"
                        type="email"
                        name="email"
                        className="form-control pf-input"
                        placeholder="tu@correo.com"
                        value={form.email}
                        onChange={cambiar('email')}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold small" htmlFor="ct-asunto">Asunto</label>
                      <select
                        id="ct-asunto"
                        name="asunto"
                        className="form-select pf-input"
                        value={form.asunto}
                        onChange={cambiar('asunto')}
                      >
                        <option value="">Selecciona un asunto</option>
                        {ASUNTOS.map((a) => (
                          <option key={a}>{a}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold small" htmlFor="ct-mensaje">Mensaje</label>
                      <textarea
                        id="ct-mensaje"
                        name="mensaje"
                        className="form-control pf-input"
                        rows="5"
                        placeholder="Describe tu consulta con el mayor detalle posible..."
                        value={form.mensaje}
                        onChange={cambiar('mensaje')}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn-pf pf-contact-submit w-100">
                        <i className="bi bi-send me-2" />
                        Enviar mensaje
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
