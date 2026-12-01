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

export async function confirmar({
  titulo = '¿Estás seguro?',
  texto = '',
  confirmText = 'Sí, continuar',
  cancelText = 'Cancelar',
  icon = 'question',
}) {
  const res = await Swal.fire({
    title: titulo,
    text: texto || undefined,
    icon,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    reverseButtons: true,
    focusCancel: true,
    customClass: {
      popup: 'pf-swal-confirm',
      title: 'pf-swal-confirm-title',
      htmlContainer: 'pf-swal-confirm-text',
      confirmButton: 'pf-swal-btn-confirm',
      cancelButton: 'pf-swal-btn-cancel',
      actions: 'pf-swal-actions',
    },
    buttonsStyling: false,
  })
  return res.isConfirmed
}
