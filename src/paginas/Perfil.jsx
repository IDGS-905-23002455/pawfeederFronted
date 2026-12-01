import { useRef } from 'react'
import { usePerfil } from '../hooks/usePerfil.js'

export default function Perfil() {
  const { form, cargando, guardando, errorMsg, exitoMsg, rol, valido, cambiar, cambiarFoto, quitarFoto, guardarPerfil } = usePerfil()
  const inputFotoRef = useRef(null)

  const inicial = (form.nombre || 'U')[0].toUpperCase()

  return (
    <div className="pf-perfil-panel">
      <div className="panel-card profile-wrap">
        <div className="pf-dashboard-hero mb-4">
          <div className="pf-dashboard-hero-copy">
            <span className="admin-eyebrow">MI PERFIL</span>
            <h2 className="admin-title mb-1">Tu espacio en PawFeeder</h2>
            <p className="admin-subtitle mb-0">Mantén tu información al día para que cuidar a tu mascota sea aún más fácil.</p>
          </div>
        </div>

        {cargando ? (
          <div className="pf-loading-box">
            <span className="pf-spinner"></span>
            <span>Cargando tu perfil...</span>
          </div>
        ) : (
          <>
            <div className="pf-profile-cover mb-4">
              <div className="pf-profile-cover-bg" aria-hidden="true">
                <img src="/imagenes/demo-profile-cover.jpg" alt="" className="pf-profile-cover-photo" />
                <div className="pf-profile-cover-overlay"></div>
              </div>
              <div className="pf-profile-cover-body">
                <div className="pf-profile-identity">
                  <div className="pf-avatar pf-avatar-lg pf-profile-avatar">
                    {form.fotoUrl ? (
                      <img src={form.fotoUrl} alt="Foto de perfil" className="pf-avatar-img" />
                    ) : (
                      <span>{inicial}</span>
                    )}
                  </div>
                  <div className="pf-profile-identity-text">
                    <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                      <h3 className="mb-0 pf-perfil-name">{form.nombre || 'Tu perfil'}</h3>
                      <span className={`badge-pf ${rol === 'admin' ? 'badge-pf-amber' : 'badge-pf-blue'}`}>
                        {rol === 'admin' ? 'Administrador' : 'Cliente PawFeeder'}
                      </span>
                    </div>
                    <p className="text-muted mb-1">{form.email}</p>
                    <p className="pf-profile-friendly mb-0"><i className="bi bi-heart-fill me-1"></i>Todo listo para cuidar a tu peludo.</p>
                  </div>
                </div>

                <div className="pf-profile-cover-actions">
                  <input ref={inputFotoRef} type="file" accept="image/*" className="d-none" onChange={cambiarFoto} />
                  <button type="button" className="btn btn-pf-primary btn-sm" onClick={() => inputFotoRef.current?.click()}>
                    <i className="bi bi-camera me-2"></i>{form.fotoUrl ? 'Cambiar foto' : 'Subir foto'}
                  </button>
                  {form.fotoUrl && (
                    <button type="button" className="btn btn-outline-secondary btn-sm" onClick={quitarFoto}>
                      Quitar foto
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-lg-4">
                <div className="panel-card p-4 h-100">
                  <div className="pf-perfil-section-head mb-3">
                    <h5 className="mb-1"><i className="bi bi-person-heart me-2" style={{ color: 'var(--pf-primary)' }}></i>Tu cuenta</h5>
                    <p className="text-muted small mb-0">La información que te identifica en PawFeeder.</p>
                  </div>

                  <div className="pf-profile-info-cards">
                    <div className="pf-profile-info-card">
                      <div className="pf-profile-info-icon"><i className="bi bi-person"></i></div>
                      <div className="pf-profile-info-label">Nombre</div>
                      <div className="pf-profile-info-value">{form.nombre || 'Sin nombre'}</div>
                    </div>
                    <div className="pf-profile-info-card">
                      <div className="pf-profile-info-icon"><i className="bi bi-envelope"></i></div>
                      <div className="pf-profile-info-label">Correo</div>
                      <div className="pf-profile-info-value">{form.email || 'Sin correo'}</div>
                    </div>
                    <div className="pf-profile-info-card">
                      <div className="pf-profile-info-icon"><i className="bi bi-telephone"></i></div>
                      <div className="pf-profile-info-label">Teléfono</div>
                      <div className="pf-profile-info-value">{form.telefono || 'Sin teléfono'}</div>
                    </div>
                    <div className="pf-profile-info-card">
                      <div className="pf-profile-info-icon"><i className="bi bi-shield-check"></i></div>
                      <div className="pf-profile-info-label">Rol</div>
                      <div className="pf-profile-info-value">{rol === 'admin' ? 'Administrador' : 'Cliente'}</div>
                    </div>
                  </div>

                  <div className="pf-profile-tip mt-4">
                    <i className="bi bi-heart me-2"></i>
                    Una foto y tus datos actualizados ayudan a personalizar tu experiencia en PawFeeder.
                  </div>
                </div>
              </div>

              <div className="col-lg-8">
                <div className="panel-card p-4 h-100">
                  <div className="pf-perfil-section-head mb-4">
                    <h5 className="mb-1"><i className="bi bi-person-gear me-2" style={{ color: 'var(--pf-primary)' }}></i>Información personal</h5>
                    <p className="text-muted small mb-0">Puedes actualizar tus datos cuando lo necesites.</p>
                  </div>

                  <form onSubmit={guardarPerfil}>
                    <div className="pf-profile-form-cards">
                      <div className="pf-profile-form-card">
                        <div className="pf-profile-form-card-head">
                          <div className="pf-profile-info-icon"><i className="bi bi-person"></i></div>
                          <div>
                            <label className="form-label fw-semibold mb-0" htmlFor="pf-perfil-nombre">Nombre completo</label>
                            <div className="text-muted small">Así te verán en tu cuenta.</div>
                          </div>
                        </div>
                        <input
                          id="pf-perfil-nombre"
                          type="text"
                          className="form-control pf-input"
                          placeholder="Tu nombre"
                          value={form.nombre}
                          onChange={(e) => cambiar('nombre', e.target.value)}
                        />
                      </div>

                      <div className="pf-profile-form-card">
                        <div className="pf-profile-form-card-head">
                          <div className="pf-profile-info-icon"><i className="bi bi-telephone"></i></div>
                          <div>
                            <label className="form-label fw-semibold mb-0" htmlFor="pf-perfil-telefono">Teléfono de contacto</label>
                            <div className="text-muted small">Para mantener tu cuenta actualizada.</div>
                          </div>
                        </div>
                        <input
                          id="pf-perfil-telefono"
                          type="text"
                          className="form-control pf-input"
                          placeholder="Ej. 4771234567"
                          value={form.telefono}
                          onChange={(e) => cambiar('telefono', e.target.value)}
                        />
                      </div>

                      <div className="pf-profile-form-card">
                        <div className="pf-profile-form-card-head">
                          <div className="pf-profile-info-icon"><i className="bi bi-envelope"></i></div>
                          <div>
                            <label className="form-label fw-semibold mb-0" htmlFor="pf-perfil-email">Correo electrónico</label>
                            <div className="text-muted small">Este correo no se puede cambiar.</div>
                          </div>
                        </div>
                        <input
                          id="pf-perfil-email"
                          type="email"
                          className="form-control pf-input"
                          readOnly
                          style={{ backgroundColor: 'var(--pf-primary-light)' }}
                          value={form.email}
                        />
                      </div>
                    </div>

                    {errorMsg && <div className="alert alert-danger py-2 small mt-3 mb-0">{errorMsg}</div>}
                    {exitoMsg && <div className="alert alert-success py-2 small mt-3 mb-0">{exitoMsg}</div>}
                    {!valido && !guardando && (
                      <div className="text-muted small mt-3">Completa tu nombre y un correo válido para poder guardar.</div>
                    )}

                    <div className="d-flex justify-content-end mt-4">
                      <button type="submit" className="btn btn-pf-primary px-4" disabled={guardando || !valido}>
                        {guardando ? (
                          <>
                            <span className="pf-spinner me-2"></span> Guardando...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-check2-circle me-2"></i>Guardar cambios
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
