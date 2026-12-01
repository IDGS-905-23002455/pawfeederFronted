import { useRecetas } from '../hooks/useRecetas.js'

export default function Recetas() {
  const {
    productos,
    recetas,
    productoSeleccionado,
    mostrandoFormulario,
    nuevoComponenteId,
    setNuevoComponenteId,
    nuevaCantidad,
    setNuevaCantidad,
    editandoReceta,
    setEditandoReceta,
    mensajeError,
    mostrandoNuevoProducto,
    nuevoProductoNombre,
    setNuevoProductoNombre,
    componentesDisponibles,
    seleccionarProducto,
    alternarFormulario,
    alternarNuevoProducto,
    registrarProducto,
    agregarComponente,
    iniciarEdicion,
    guardarEdicion,
    cancelarEdicion,
    eliminar,
  } = useRecetas()

  return (
    <div className="pf-inventario-panel">
      <div className="rec-container">
        <div className="pf-dashboard-hero mb-4">
          <div className="pf-dashboard-hero-copy">
            <span className="admin-eyebrow">FABRICACIÓN</span>
            <h2 className="admin-title mb-1">Recetas de Dispensadores</h2>
            <p className="admin-subtitle mb-0">Define los componentes necesarios para fabricar cada modelo de dispensador.</p>
          </div>
          <button className="btn-add" onClick={alternarNuevoProducto}>
            {mostrandoNuevoProducto ? 'Cancelar' : '+ Nueva receta'}
          </button>
        </div>

        {mensajeError && <div className="alert-error">{mensajeError}</div>}

        {mostrandoNuevoProducto && (
          <div className="custom-card mb-4">
            <div className="card-header-custom">
              <h5>Registrar nueva receta</h5>
            </div>
            <div className="card-body-custom">
              <form onSubmit={registrarProducto} className="row-form">
                <div className="form-group flex-grow">
                  <label>Nombre del dispensador / receta</label>
                  <input
                    type="text"
                    className="custom-input"
                    placeholder="Ej. PawFeeder Mini"
                    value={nuevoProductoNombre}
                    onChange={(e) => setNuevoProductoNombre(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group align-end d-flex gap-2" style={{ flexDirection: 'row' }}>
                  <button type="submit" className="btn-custom-primary">Guardar</button>
                  <button type="button" className="btn-cancel" onClick={alternarNuevoProducto}>Cancelar</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="split-layout">
          <div className="left-panel">
            <div className="custom-card">
              <div className="card-header-custom bg-mint">
                <h5>Tipos de Dispensador</h5>
              </div>
              <div className="card-body-custom p-0">
                <div className="producto-list">
                  {productos.map((p) => (
                    <div
                      className={`producto-item${productoSeleccionado?.id === p.id ? ' active' : ''}`}
                      onClick={() => seleccionarProducto(p)}
                      key={p.id}
                    >
                      <div className="producto-info">
                        <span className="producto-nombre">{p.nombre}</span>
                        <span
                          className={`producto-badge ${
                            p.componentesCount > 0 ? 'badge-completa' : 'badge-incompleta'
                          }`}
                        >
                          {p.componentesCount} componente{p.componentesCount !== 1 ? 's' : ''}
                        </span>
                      </div>
                      <span className="producto-stock">Stock: {p.stock}</span>
                    </div>
                  ))}
                  {productos.length === 0 && (
                    <div className="pf-empty-state m-3">
                      <div className="pf-empty-icon"><i className="bi bi-journal-text"></i></div>
                      <div className="pf-empty-title">No hay productos registrados</div>
                      <p className="pf-empty-text">Registra un producto para definir su receta de fabricación.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="right-panel">
            {!productoSeleccionado && (
              <div className="custom-card">
                <div className="card-body-custom">
                  <div className="receta-empty-select">
                    <div className="receta-empty-select-icon"><i className="bi bi-journal-richtext"></i></div>
                    <h5>Selecciona un dispensador</h5>
                    <p>Elige un tipo de dispensador en la lista para ver o editar su receta de fabricación.</p>
                  </div>
                </div>
              </div>
            )}

            {productoSeleccionado && (
              <div className="custom-card">
                <div className="card-header-custom">
                  <h5>Receta: {productoSeleccionado.nombre}</h5>
                </div>
                <div className="card-body-custom">
                  <div className="receta-actions">
                    <button className="btn-add-small" onClick={alternarFormulario}>
                      {mostrandoFormulario ? 'Cancelar' : '+ Agregar Componente'}
                    </button>
                  </div>

                  {mostrandoFormulario && (
                    <div className="add-form">
                      <select
                        className="custom-input"
                        value={nuevoComponenteId}
                        onChange={(e) => setNuevoComponenteId(Number(e.target.value))}
                      >
                        <option value="0">Seleccionar componente...</option>
                        {componentesDisponibles.map((c) => (
                          <option value={c.id} key={c.id}>
                            {c.nombre} (Stock: {c.stock})
                          </option>
                        ))}
                      </select>
                      <input
                        type="number"
                        className="custom-input w-cant"
                        placeholder="Cantidad"
                        min="1"
                        style={{ width: 100 }}
                        value={nuevaCantidad}
                        onChange={(e) => setNuevaCantidad(Number(e.target.value))}
                      />
                      <button
                        className="btn-custom-primary"
                        onClick={agregarComponente}
                        disabled={nuevoComponenteId <= 0 || nuevaCantidad <= 0}
                      >
                        Agregar
                      </button>
                    </div>
                  )}

                  <div className="pf-table-wrap">
                    <table className="custom-table">
                      <thead>
                        <tr>
                          <th>Componente</th>
                          <th className="text-center">Cantidad</th>
                          <th className="text-center">Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recetas.map((r) => (
                          <tr key={r.id}>
                            <td className="fw-bold">{r.componenteNombre}</td>
                            <td className="text-center">{r.cantidadRequerida} pza</td>
                            <td className="text-center">
                              <div className="actions-wrapper">
                                <button className="btn-action-outline btn-edit-outline" onClick={() => iniciarEdicion(r)}>
                                  Editar
                                </button>
                                <button className="btn-action-outline btn-delete-outline" onClick={() => eliminar(r)}>
                                  Eliminar
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                        {recetas.length === 0 && (
                          <tr>
                            <td colSpan="3" className="py-4">
                              <div className="pf-empty-state">
                                <div className="pf-empty-icon"><i className="bi bi-list-check"></i></div>
                                <div className="pf-empty-title">Receta sin componentes</div>
                                <p className="pf-empty-text">Agrega los componentes necesarios para fabricar este dispensador.</p>
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {editandoReceta && (
              <div className="custom-card edit-card">
                <div className="card-header-custom">
                  <h5>Editar: {editandoReceta.componenteNombre}</h5>
                </div>
                <div className="card-body-custom">
                  <form onSubmit={guardarEdicion} className="row-form">
                    <div className="form-group w-fixed">
                      <label>Cantidad</label>
                      <input
                        type="number"
                        className="custom-input"
                        min="1"
                        required
                        value={editandoReceta.cantidadRequerida}
                        onChange={(e) =>
                          setEditandoReceta((prev) => ({ ...prev, cantidadRequerida: Number(e.target.value) }))
                        }
                      />
                    </div>
                    <div className="form-group align-end d-flex gap-2" style={{ flexDirection: 'row' }}>
                      <button type="submit" className="btn-custom-primary">
                        Guardar
                      </button>
                      <button type="button" className="btn-cancel" onClick={cancelarEdicion}>
                        Cancelar
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
