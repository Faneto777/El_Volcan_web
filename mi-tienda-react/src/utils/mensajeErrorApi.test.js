import { mensajeErrorApi } from './mensajeErrorApi'

function respuestaCon(datos) {
  return { json: () => Promise.resolve(datos) }
}

describe('mensajeErrorApi', () => {
  it('usa el mensaje personalizado de un detalle de validación', async () => {
    const respuesta = respuestaCon({
      error: 'Revisa los campos indicados y vuelve a intentarlo',
      detalles: [{ campo: 'email', mensaje: 'Ingresa un correo electrónico válido' }],
    })

    await expectAsync(mensajeErrorApi(respuesta, 'Error desconocido'))
      .toBeResolvedTo('Ingresa un correo electrónico válido')
  })

  it('incluye los campos cuando hay varios errores de validación', async () => {
    const respuesta = respuestaCon({
      error: 'Revisa los campos indicados y vuelve a intentarlo',
      detalles: [
        { campo: 'nombre', mensaje: 'El nombre es obligatorio' },
        { campo: 'email', mensaje: 'Ingresa un correo electrónico válido' },
      ],
    })

    await expectAsync(mensajeErrorApi(respuesta, 'Error desconocido'))
      .toBeResolvedTo('nombre: El nombre es obligatorio · email: Ingresa un correo electrónico válido')
  })

  it('mantiene compatibilidad con respuestas antiguas y usa el mensaje alternativo', async () => {
    await expectAsync(mensajeErrorApi(respuestaCon({ detail: 'Error anterior' }), 'Alternativo'))
      .toBeResolvedTo('Error anterior')
    await expectAsync(mensajeErrorApi(respuestaCon(null), 'Alternativo'))
      .toBeResolvedTo('Alternativo')
  })
})
