import { useState } from 'react'
import { CORREO_SOPORTE } from '../datos/contacto.js'
import { toast } from '../ui/toast.js'

export function useContacto() {
  const [form, setForm] = useState({ nombre: '', email: '', asunto: '', mensaje: '' })

  const cambiar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value })

  function enviar(e) {
    e.preventDefault()

    const nombre = form.nombre.trim()
    const email = form.email.trim()
    const mensaje = form.mensaje.trim()
    if (!nombre || !email || !mensaje) {
      toast.warn('Completa nombre, correo y mensaje para continuar.')
      return
    }

    const asunto = form.asunto || 'Consulta desde PawFeeder'
    const cuerpo = `${mensaje}\n\n—\nNombre: ${nombre}\nCorreo: ${email}`
    const mailto = `mailto:${CORREO_SOPORTE}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`

    const a = document.createElement('a')
    a.href = mailto
    a.style.display = 'none'
    document.body.appendChild(a)
    a.click()
    a.remove()

    toast.success('Se abrió tu aplicación de correo con el mensaje listo para enviar.')
    setForm({ nombre: '', email: '', asunto: '', mensaje: '' })
  }

  return { form, cambiar, enviar }
}
