export async function mensajeErrorApi(respuesta, mensajeAlternativo) {
  const datos = await respuesta.json().catch(() => null)
  const detalles = Array.isArray(datos?.detalles)
    ? datos.detalles.filter((detalle) => typeof detalle?.mensaje === 'string' && detalle.mensaje.trim())
    : []

  if (detalles.length === 1) return detalles[0].mensaje
  if (detalles.length > 1) {
    return detalles
      .map(({ campo, mensaje }) => (campo ? `${campo}: ${mensaje}` : mensaje))
      .join(' · ')
  }

  return datos?.error || datos?.detail || datos?.message || mensajeAlternativo
}
