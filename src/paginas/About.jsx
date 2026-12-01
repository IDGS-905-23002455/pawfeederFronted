import { Link } from 'react-router-dom'
import { Cotizador } from '../componentes/Cotizador.jsx'
import { EncabezadoPagina } from '../componentes/EncabezadoPagina.jsx'

const BENEFICIOS = [
  { icono: 'bi bi-wifi', texto: 'Control remoto por WiFi / MQTT' },
  { icono: 'bi bi-rulers', texto: 'Sensor ultrasónico de nivel de croqueta' },
  { icono: 'bi bi-phone', texto: 'Panel web responsivo con vista móvil' },
  { icono: 'bi bi-clock-history', texto: 'Historial de comidas y reportes' },
]

const PASOS = [
  {
    icono: 'bi bi-calendar-check',
    titulo: 'Programa',
    texto: 'Define horarios y porciones para cada mascota desde el panel.',
    img: '/imagenes/demo-dashboard-dog.jpg',
    alt: 'Panel de control PawFeeder con una mascota',
  },
  {
    icono: 'bi bi-lightning-charge',
    titulo: 'Dispensa',
    texto: 'El dispositivo sirve la comida automáticamente o bajo demanda.',
    img: '/imagenes/web-device.jpg',
    alt: 'Dispensador inteligente PawFeeder',
  },
  {
    icono: 'bi bi-shield-check',
    titulo: 'Supervisa',
    texto: 'Consulta el nivel de alimento y el estado de cada comida.',
    img: '/imagenes/demo-profile-cover.jpg',
    alt: 'Mascota feliz bajo supervisión PawFeeder',
  },
]

export default function About() {
  return (
    <>
      <EncabezadoPagina
        etiqueta="Sobre nosotros"
        titulo="El proyecto PawFeeder"
        descripcion="PawFeeder nace como un proyecto universitario de IoT con el objetivo de mejorar el bienestar animal mediante tecnología accesible y de código abierto."
        ancho={680}
      />

      <section className="pf-section pf-about-section">
        <div className="container-xl">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="pf-about-image-wrap">
                <img src="/imagenes/web-hero.jpg" alt="Dispensador inteligente PawFeeder" className="pf-about-image" />
                <div className="pf-about-image-tag">
                  <i className="bi bi-cpu" />
                  <span>Hardware + software en un solo sistema</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <span className="pf-section-label">¿Qué es PawFeeder?</span>
              <h2 className="fw-bold mb-3">Un dispensador inteligente para mascotas</h2>
              <p className="text-muted mb-3">
                PawFeeder combina hardware Arduino con una aplicación web y móvil para ofrecer un sistema completo de
                alimentación automatizada. El dispositivo se conecta a tu red WiFi y responde a comandos en tiempo real.
              </p>
              <p className="text-muted mb-4">
                Puedes programar horarios fijos, activar comidas manualmente desde cualquier lugar y recibir
                notificaciones cuando el nivel de alimento sea bajo.
              </p>
              <div className="pf-about-benefits">
                {BENEFICIOS.map(({ icono, texto }) => (
                  <div className="pf-about-benefit" key={texto}>
                    <span className="pf-about-benefit-icon"><i className={`bi ${icono}`} /></span>
                    <span>{texto}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pf-about-steps">
        <div className="container-xl">
          <div className="text-center mb-5">
            <span className="pf-section-label">Cómo funciona</span>
            <h2 className="fw-bold mb-2">Simple para ti, preciso para tu mascota</h2>
            <p className="text-muted mb-0">Tres pasos para tener la alimentación bajo control.</p>
          </div>
          <div className="row g-4">
            {PASOS.map((paso, i) => (
              <div className="col-md-4" key={paso.titulo}>
                <div className="pf-card pf-about-step-card h-100">
                  <div className="pf-about-step-media">
                    <img src={paso.img} alt={paso.alt} loading="lazy" />
                    <span className="pf-about-step-num">0{i + 1}</span>
                  </div>
                  <div className="pf-about-step-body">
                    <span className="pf-icon"><i className={`bi ${paso.icono}`} /></span>
                    <h5 className="fw-bold mb-2">{paso.titulo}</h5>
                    <p className="text-muted small mb-0">{paso.texto}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cotizador />

      <section className="pf-about-team">
        <div className="container-xl">
          <div className="pf-about-team-panel">
            <div className="pf-about-team-copy">
              <span className="pf-section-label">El equipo</span>
              <h2 className="fw-bold mb-2">Desarrollado en <span>IDGS1005</span></h2>
              <p className="mb-4">
                Proyecto universitario de IoT construido por el equipo NEXUS para la materia Aplicación Web Progresiva.
              </p>
              <div className="pf-about-team-tags">
                <span><i className="bi bi-journal-text" /> Aplicación Web Progresiva</span>
                <span><i className="bi bi-cpu" /> Proyecto IoT</span>
                <span><i className="bi bi-people" /> Equipo NEXUS</span>
              </div>
            </div>
            <div className="pf-about-team-badge">
              <span className="pf-about-team-avatar"><i className="bi bi-person-badge" /></span>
              <strong>NEXUS</strong>
              <small>Equipo de desarrollo</small>
              <span className="pf-about-team-code">IDGS1005</span>
            </div>
          </div>
        </div>
      </section>
      
      <section className="pf-about-cta">
        <div className="container-xl">
          <div className="pf-about-cta-card">
            <div className="pf-about-cta-copy">
              <span className="pf-about-cta-eyebrow">
                <i className="bi bi-question-circle" />
                ¿Tienes preguntas?
              </span>
              <h2 className="fw-bold mb-2">Estamos aquí para ayudarte</h2>
              <p className="mb-0">
                Revisa el manual, conoce lo que opinan otros dueños o escríbenos directamente.
              </p>
            </div>
            <div className="pf-about-cta-actions">
              <Link to="/manual" className="btn-pf-outline pf-about-cta-light text-decoration-none">
                <i className="bi bi-journal-text me-2" />
                Ver manual
              </Link>
              <Link to="/opiniones" className="btn-pf-outline pf-about-cta-light text-decoration-none">
                <i className="bi bi-chat-square-heart me-2" />
                Comentarios
              </Link>
              <Link to="/contacto" className="btn-pf pf-about-cta-primary text-decoration-none">
                <i className="bi bi-envelope me-2" />
                Contacto
              </Link>
            </div>
          </div>
        </div>
      </section>


    </>
  )
}
