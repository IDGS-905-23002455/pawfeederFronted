const listeners = new Set()
let idSeq = 0

export const toast = {
  show(tipo, mensaje, duracion = 3500) {
    const item = { id: ++idSeq, tipo, mensaje }
    listeners.forEach((fn) => fn({ action: 'add', item }))
    if (duracion > 0) {
      setTimeout(() => {
        listeners.forEach((fn) => fn({ action: 'remove', id: item.id }))
      }, duracion)
    }
    return item.id
  },
  success(mensaje, duracion) { return this.show('ok', mensaje, duracion) },
  error(mensaje, duracion) { return this.show('error', mensaje, duracion ?? 4500) },
  info(mensaje, duracion) { return this.show('info', mensaje, duracion) },
  warn(mensaje, duracion) { return this.show('warn', mensaje, duracion) },
  remove(id) { listeners.forEach((fn) => fn({ action: 'remove', id })) },
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn) },
}
