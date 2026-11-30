import Swal from 'sweetalert2'

const base = {
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3200,
  timerProgressBar: true,
  showCloseButton: true,
  customClass: {
    popup: 'pf-swal-toast',
    title: 'pf-swal-title',
    timerProgressBar: 'pf-swal-progress',
  },
  didOpen: (t) => {
    t.onmouseenter = Swal.stopTimer
    t.onmouseleave = Swal.resumeTimer
  },
}

const Toast = Swal.mixin(base)

const iconos = {
  ok: 'success',
  error: 'error',
  info: 'info',
  warn: 'warning',
}

export const toast = {
  show(tipo, mensaje, duracion = 3200) {
    const icon = iconos[tipo] || 'info'
    const text = typeof mensaje === 'string' ? mensaje : String(mensaje ?? '')
    return Toast.fire({
      icon,
      title: text.includes('\n') ? undefined : text,
      html: text.includes('\n') ? `<div style="text-align:left;line-height:1.5">${text.replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>')}</div>` : undefined,
      timer: duracion,
    })
  },
  success(mensaje, duracion) { return this.show('ok', mensaje, duracion) },
  error(mensaje, duracion) { return this.show('error', mensaje, duracion ?? 4500) },
  info(mensaje, duracion) { return this.show('info', mensaje, duracion) },
  warn(mensaje, duracion) { return this.show('warn', mensaje, duracion) },
}
