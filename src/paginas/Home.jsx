import { Link } from 'react-router-dom'
import { MockupApp } from '../componentes/MockupApp.jsx'

const CARACTERISTICAS = [
  {
    titulo: 'Horarios automáticos',
    texto:
      'Programa hasta 6 comidas diarias con porciones exactas. El dispensador funciona aunque no tengas internet.',
    icono: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2C5F8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    titulo: 'Control desde tu móvil',
    texto:
      'Activa una comida manual, ajusta la porción o cambia el horario desde la app en cualquier momento.',
    icono: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2C5F8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
  },
  {
    titulo: 'Historial y alertas',
    texto:
      'Consulta cuándo y cuánto comió tu mascota. Recibe alertas cuando el nivel de croqueta sea bajo.',
    icono: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2C5F8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M7 14l4-4 4 3 5-6" />
      </svg>
    ),
  },
  {
    titulo: 'Múltiples mascotas',
    texto:
      'Registra varios perfiles con sus propias dietas y horarios. Ideal para hogares con más de una mascota.',
    icono: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2C5F8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12c0 4.4-3.6 8-8 8s-8-3.6-8-8 3.6-8 8-8 8 3.6 8 8z" />
        <path d="M12 8v4l3 2" />
      </svg>
    ),
  },
  {
    titulo: 'Conexión segura',
    texto:
      'Comunicación cifrada entre el dispositivo y la app. Tus datos y los de tu mascota siempre protegidos.',
    icono: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2C5F8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
  {
    titulo: 'Fácil instalación',
    texto:
      'Conéctalo a tu red WiFi en menos de 5 minutos. Sin herramientas, sin configuraciones complicadas.',
    icono: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2C5F8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
]

const HARDWARE = [
  { nombre: 'Arduino + ESP8266', detalle: 'Microcontrolador WiFi' },
  { nombre: 'HC-SR04', detalle: 'Sensor ultrasónico' },
  { nombre: 'Servo 9g', detalle: 'Control de porciones' },
  { nombre: 'MQTT / HTTP', detalle: 'Protocolo IoT' },
]

const PASOS = [
  {
    num: '01',
    titulo: 'Configura el dispensador',
    texto: 'Conecta PawFeeder a tu WiFi, registra tu mascota y define sus porciones en minutos.',
    img: '/imagenes/demo-step-1.jpg',
    alt: 'Persona configurando cuidado de mascota',
  },
  {
    num: '02',
    titulo: 'Programa sus comidas',
    texto: 'Crea horarios automáticos según la rutina de tu mascota desde la app o el panel web.',
    img: '/imagenes/demo-step-2.jpg',
    alt: 'Perro esperando su comida',
  },
  {
    num: '03',
    titulo: 'Monitorea con tranquilidad',
    texto: 'Revisa historial, recibe alertas y dispensa manualmente cuando lo necesites.',
    img: '/imagenes/demo-step-3.jpg',
    alt: 'Mascota feliz en casa',
  },
]

const TESTIMONIOS = [
  {
    nombre: 'Mariana G.',
    mascota: 'Dueña de Luna',
    texto: 'Me da mucha tranquilidad saber que Luna come a su hora aunque yo llegue tarde del trabajo.',
    img: '/imagenes/demo-avatar-1.jpg',
  },
  {
    nombre: 'Carlos R.',
    mascota: 'Dueño de Max',
    texto: 'La app es muy fácil de usar. Programé los horarios en minutos y el dispensador funciona perfecto.',
    img: '/imagenes/demo-avatar-2.jpg',
  },
  {
    nombre: 'Ana P.',
    mascota: 'Dueña de Milo',
    texto: 'Me encanta poder ver el historial y recibir alertas. Se siente como un producto muy completo.',
    img: '/imagenes/demo-avatar-3.jpg',
  },
]

export default function Home() {
  return (
    <>
      <section className="pf-hero pf-hero-home">
        <div className="pf-hero-bg" aria-hidden="true">
          <img src="/imagenes/web-hero.jpg" alt="" />
          <div className="pf-hero-overlay" />
        </div>
        <div className="container-xl position-relative">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-lg-1 order-2">
              <span className="pf-badge mb-3"><i className="bi bi-cpu me-1" />Dispensador IoT con Arduino</span>
              <h1 className="display-4 lh-sm mb-4" style={{ fontWeight: 900, color: 'var(--pf-navy)' }}>
                Alimenta a tu mascota
                <br />
                <span style={{ color: 'var(--pf-primary)' }}>desde cualquier lugar</span>
              </h1>
              <p className="fs-5 mb-4" style={{ maxWidth: 540, color: '#41566f' }}>
                PawFeeder es un dispensador inteligente de croquetas controlado por IoT. Programa horarios, ajusta
                porciones y monitorea a tu mascota en tiempo real, con una experiencia simple y confiable.
              </p>
              <div className="d-flex flex-wrap gap-3 mb-4">
                <Link to="/registro" className="btn-pf text-decoration-none">
                  <i className="bi bi-rocket-takeoff me-2" />
                  Comenzar gratis
                </Link>
                <Link to="/about" className="btn-pf-outline text-decoration-none">
                  <i className="bi bi-play-circle me-2" />Conocer el proyecto
                </Link>
              </div>
              <div className="pf-hero-trust">
                {[
                  { icono: 'bi-shield-check', texto: 'Seguro y confiable' },
                  { icono: 'bi-wifi', texto: 'Conectado por WiFi' },
                  { icono: 'bi-heart', texto: 'Pensado para tu mascota' },
                ].map((item) => (
                  <span key={item.texto} className="pf-trust-pill">
                    <i className={`bi ${item.icono}`} /> {item.texto}
                  </span>
                ))}
              </div>
              <div className="d-flex gap-4 mt-5 flex-wrap">
                {[
                  { valor: '500+', texto: 'Mascotas felices' },
                  { valor: '99%', texto: 'Precisión en porciones' },
                  { valor: '24/7', texto: 'Monitoreo continuo' },
                ].map(({ valor, texto }) => (
                  <div key={texto} className="pf-stat-mini">
                    <div className="fw-bold fs-4" style={{ color: 'var(--pf-primary)' }}>{valor}</div>
                    <div className="text-muted small">{texto}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6 order-lg-2 order-1">
              <div className="pf-hero-visual">
                <MockupApp />
                <div className="pf-floating-card pf-floating-card-left d-none d-md-flex">
                  <img src="/imagenes/demo-pets.jpg" alt="Perros felices" />
                  <div>
                    <div className="fw-bold small" style={{ color: 'var(--pf-navy)' }}>Mascotas felices</div>
                    <div className="text-muted" style={{ fontSize: '0.72rem' }}>Alimentación a tiempo</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pf-section" id="features">
        <div className="container-xl">
          <div className="text-center mb-5">
            <div className="pf-section-label">¿Por qué PawFeeder?</div>
            <h2 className="fw-bold fs-1">Todo lo que tu mascota necesita</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: 500 }}>
              Tecnología IoT diseñada para hacer la vida de tu mascota más cómoda y la tuya más tranquila.
            </p>
          </div>
          <div className="row g-4">
            {CARACTERISTICAS.map(({ titulo, texto, icono }) => (
              <div className="col-md-6 col-lg-4" key={titulo}>
                <div className="pf-card h-100">
                  <div className="pf-icon">{icono}</div>
                  <h5 className="fw-bold mb-2">{titulo}</h5>
                  <p className="text-muted small mb-0">{texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pf-section pf-home-steps">
        <div className="container-xl">
          <div className="row align-items-end mb-5 g-3">
            <div className="col-lg-7">
              <div className="pf-section-label">Cómo funciona</div>
              <h2 className="fw-bold fs-1 mb-0">Tan fácil como configurar, programar y confiar</h2>
            </div>
            <div className="col-lg-5">
              <p className="text-muted mb-0">Una experiencia pensada para que cualquier persona pueda cuidar la alimentación de su mascota sin complicaciones.</p>
            </div>
          </div>
          <div className="row g-4">
            {PASOS.map((paso) => (
              <div className="col-md-4" key={paso.num}>
                <div className="pf-step-card h-100">
                  <div className="pf-step-img-wrap">
                    <img src={paso.img} alt={paso.alt} className="pf-step-img" loading="lazy" />
                    <span className="pf-step-num">{paso.num}</span>
                  </div>
                  <div className="p-4">
                    <h5 className="fw-bold mb-2" style={{ color: 'var(--pf-navy)' }}>{paso.titulo}</h5>
                    <p className="text-muted small mb-0">{paso.texto}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: '#fff', padding: '5rem 0' }}>
        <div className="container-xl">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <img src="/imagenes/web-device.jpg" alt="Dispensador PawFeeder" className="pf-hero-img" />
            </div>
            <div className="col-lg-7">
              <div className="pf-section-label">El hardware</div>
              <h2 className="fw-bold fs-1 mb-3">
                Tecnología Arduino
                <br />al servicio de tu mascota
              </h2>
              <div className="pf-divider" />
              <p className="text-muted mb-4">
                El corazón de PawFeeder es un microcontrolador Arduino con módulo WiFi, sensor ultrasónico de nivel y
                un servo motor de precisión para controlar las porciones.
              </p>
              <div className="row g-3">
                {HARDWARE.map((item) => (
                  <div className="col-6" key={item.nombre}>
                    <div className="pf-stat">
                      <div className="fw-bold" style={{ color: 'var(--pf-primary)' }}>{item.nombre}</div>
                      <div className="small text-muted mt-1">{item.detalle}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="download" className="pf-cta-section">
        <div className="container-xl">
          <div className="pf-cta-card">
            <div className="row align-items-center g-4">
              <div className="col-lg-7">
                <span className="pf-badge mb-3" style={{ background: 'rgba(255,255,255,0.14)', color: '#fff' }}>Empieza hoy</span>
                <h2 className="fw-bold display-6 mb-3 text-white">¿Listo para darle a tu mascota una rutina más inteligente?</h2>
                <p className="mb-4 text-white-50 fs-5" style={{ maxWidth: 560 }}>
                  Crea tu cuenta gratis, registra a tu mascota y comienza a programar sus comidas con PawFeeder.
                </p>
                <div className="d-flex flex-wrap gap-3">
                  <Link to="/registro" className="text-decoration-none px-4 py-3 fw-semibold rounded-pill" style={{ background: 'var(--pf-amber)', color: '#1E3A5C' }}>
                    <i className="bi bi-person-plus me-2" />Crear cuenta gratis
                  </Link>
                  <Link to="/contacto" className="text-decoration-none px-4 py-3 fw-semibold rounded-pill" style={{ border: '1.5px solid rgba(255,255,255,0.35)', color: '#fff' }}>
                    Contactar
                  </Link>
                </div>
              </div>
              <div className="col-lg-5 d-none d-lg-block">
                <img src="/imagenes/hola.jpg" alt="Perro feliz" className="pf-cta-img" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
