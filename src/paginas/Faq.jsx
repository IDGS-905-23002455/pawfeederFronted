import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ListaPreguntas } from '../componentes/ListaPreguntas.jsx'
import { CATEGORIAS } from '../datos/faq.js'
import { useAcordeon } from '../hooks/useAcordeon.js'

const normalizar = (texto) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const TOTAL_GENERAL = CATEGORIAS.reduce((acc, c) => acc + c.preguntas.length, 0)

export default function Faq() {
  const { abierta, alternar } = useAcordeon()
  const [busqueda, setBusqueda] = useState('')

  const categoriasFiltradas = useMemo(() => {
    const termino = normalizar(busqueda.trim())
    if (!termino) return CATEGORIAS

    return CATEGORIAS.map((categoria) => ({
      ...categoria,
      preguntas: categoria.preguntas.filter(({ pregunta, respuesta }) =>
        normalizar(`${pregunta} ${respuesta}`).includes(termino),
      ),
    })).filter((categoria) => categoria.preguntas.length > 0)
  }, [busqueda])

  const resultados = categoriasFiltradas.reduce((acc, c) => acc + c.preguntas.length, 0)

  return (
    <main className="pf-faq-page">
      <section className="pf-faq-hero">
        <div className="container-xl">
          <div className="pf-faq-hero-inner">
            <span className="pf-faq-eyebrow">
              <i className="bi bi-chat-square-heart" /> Centro de ayuda
            </span>
            <h1 className="pf-faq-title" aria-label="Preguntas frecuentes">
              Preguntas <span>frecuentes</span>
            </h1>
            <p className="pf-faq-lead">
              Encuentra respuestas rápidas sobre compra, uso diario y cuidado de tu PawFeeder.
            </p>
            <div className="pf-faq-stats">
              <div className="pf-faq-stat">
                <strong>{CATEGORIAS.length}</strong>
                <span>Categorías</span>
              </div>
              <div className="pf-faq-stat">
                <strong>{TOTAL_GENERAL}</strong>
                <span>Respuestas</span>
              </div>
              <div className="pf-faq-stat">
                <strong>24 h</strong>
                <span>Respuesta por correo</span>
              </div>
            </div>
          </div>

          <div className="pf-faq-hero-art" aria-hidden="true">
            <img src="/imagenes/perrito.jpg" alt="" />
          </div>
        </div>
      </section>

      <section className="pf-faq-content">
        <div className="container-xl">
          <div className="pf-faq-search-area">
            <div className="pf-faq-search">
              <i className="bi bi-search" />
              <input
                type="search"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Busca una respuesta..."
                aria-label="Buscar en preguntas frecuentes"
              />
              {busqueda && (
                <button type="button" className="pf-faq-search-clear" onClick={() => setBusqueda('')} aria-label="Limpiar búsqueda">
                  <i className="bi bi-x-lg" />
                </button>
              )}
            </div>
            <p className="pf-faq-results">
              {busqueda.trim()
                ? `${resultados} ${resultados === 1 ? 'resultado' : 'resultados'} para “${busqueda.trim()}”`
                : `${TOTAL_GENERAL} respuestas en ${CATEGORIAS.length} categorías`}
            </p>
          </div>

          <div className="pf-faq-layout">
            <aside className="pf-faq-nav" aria-label="Categorías de preguntas frecuentes">
              <div className="pf-faq-nav-card">
                <p className="pf-faq-nav-title">Categorías</p>
                {categoriasFiltradas.map((categoria) => (
                  <a
                    key={categoria.titulo}
                    href={`#faq-${categoria.titulo.toLowerCase().replace(/\s+/g, '-')}`}
                    className="pf-faq-nav-link"
                  >
                    <span className="pf-faq-nav-icon">
                      <i className={`bi ${categoria.icono}`} />
                    </span>
                    <span className="pf-faq-nav-text">
                      <strong>{categoria.titulo}</strong>
                      <small>{categoria.preguntas.length} preguntas</small>
                    </span>
                    <i className="bi bi-arrow-right-short pf-faq-nav-arrow" />
                  </a>
                ))}
                {resultados === 0 && <p className="pf-faq-nav-empty">Sin categorías para esta búsqueda.</p>}
              </div>
            </aside>

            <div className="pf-faq-main">
              {categoriasFiltradas.map((categoria, c) => {
                const id = `faq-${categoria.titulo.toLowerCase().replace(/\s+/g, '-')}`
                return (
                  <section className="pf-faq-category" key={categoria.titulo} id={id}>
                    <div className="pf-faq-category-head">
                      <div className="pf-faq-category-icon">
                        <i className={`bi ${categoria.icono}`} />
                      </div>
                      <div>
                        <h2 className="pf-faq-category-title">{categoria.titulo}</h2>
                        <p className="pf-faq-category-meta">
                          {categoria.preguntas.length}{' '}
                          {categoria.preguntas.length === 1 ? 'pregunta' : 'preguntas'}
                        </p>
                      </div>
                    </div>

                    <ListaPreguntas
                      preguntas={categoria.preguntas}
                      categoria={c}
                      abierta={abierta}
                      alternar={alternar}
                    />
                  </section>
                )
              })}

              {resultados === 0 && (
                <div className="pf-empty-state pf-faq-empty">
                  <div className="pf-empty-icon"><i className="bi bi-search" /></div>
                  <div className="pf-empty-title">No encontramos esa respuesta</div>
                  <p className="pf-empty-text">Prueba con otras palabras o escríbenos directamente.</p>
                  <Link to="/contacto" className="btn-pf-outline btn-sm mt-3 text-decoration-none d-inline-block">
                    Contactar soporte
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="pf-faq-cta">
        <div className="container-xl">
          <div className="pf-faq-cta-card">
            <div>
              <span className="pf-faq-eyebrow pf-faq-eyebrow-light">
                <i className="bi bi-headset" /> ¿Aún tienes dudas?
              </span>
              <h2 className="pf-faq-cta-title">Estamos aquí para ayudarte</h2>
              <p className="pf-faq-cta-text">
                Si no encontraste lo que buscabas, escríbenos y te respondemos lo antes posible.
              </p>
            </div>
            <div className="pf-faq-cta-actions">
              <Link to="/contacto" className="btn-pf text-decoration-none">
                <i className="bi bi-envelope me-2" /> Contactar soporte
              </Link>
              <Link to="/manual" className="pf-faq-cta-secondary text-decoration-none">
                Ver manual <i className="bi bi-arrow-right ms-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
