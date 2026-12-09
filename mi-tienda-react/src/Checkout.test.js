import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import CarritoProvider from './context/CarritoProvider'
import { Checkout, PagoError } from './pages/Checkout'
import { simularFetch } from './test/fetchMock'

const CLAVE_CARRITO = 'elvolcan_react_carrito'

const itemEjemplo = {
  id: 'CL001',
  nombre: 'Cilindro GLP 5 kg',
  precio: 6500,
  imagen: '/assets/productos/cilindro.jpg',
  cantidad: 2,
}

const montar = () =>
  render(
    <MemoryRouter initialEntries={['/checkout']}>
      <CarritoProvider>
        <Routes>
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/pago-correcto" element={<p>PAGO CORRECTO</p>} />
          <Route path="/pago-error" element={<PagoError />} />
        </Routes>
      </CarritoProvider>
    </MemoryRouter>
  )

const escribir = (etiqueta, valor) =>
  fireEvent.change(screen.getByLabelText(etiqueta), { target: { value: valor } })

describe('Checkout', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('deberia mostrar un mensaje si el carrito esta vacio', () => {
    montar()

    expect(screen.getByText('No hay productos para pagar.')).not.toBeNull()
    expect(screen.queryByRole('button', { name: /pagar ahora/i })).toBeNull()
  })

  it('deberia mostrar error y no navegar si el formulario esta incompleto', () => {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify([itemEjemplo]))
    montar()

    fireEvent.click(screen.getByRole('button', { name: /pagar ahora/i }))

    expect(
      screen.getByText('Completa nombre, correo válido, calle y comuna para continuar.')
    ).not.toBeNull()
    expect(screen.queryByText('PAGO CORRECTO')).toBeNull()
    expect(screen.queryByText('PAGO ERROR')).toBeNull()
   
    expect(screen.getByRole('button', { name: /pagar ahora/i })).not.toBeNull()
  })

  it('deberia exigir la calle aunque el resto de los datos este completo', () => {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify([itemEjemplo]))
    montar()

    escribir('Nombre*', 'Jose')
    escribir('Apellidos*', 'Perez')
    escribir('Correo*', 'jose@correo.cl')
    fireEvent.click(screen.getByRole('button', { name: /pagar ahora/i }))

    expect(
      screen.getByText('Completa nombre, correo válido, calle y comuna para continuar.')
    ).not.toBeNull()
    expect(screen.queryByText('PAGO CORRECTO')).toBeNull()
  })

  it('deberia navegar a pago correcto y vaciar el carrito con datos completos', async () => {
    simularFetch({ id: 1 })
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify([itemEjemplo]))
    montar()

    escribir('Nombre*', 'Jose')
    escribir('Apellidos*', 'Perez')
    escribir('Correo*', 'jose@correo.cl')
    escribir('Calle*', 'Los Crisantemos 123')
    fireEvent.click(screen.getByRole('button', { name: /pagar ahora/i }))

    expect(await screen.findByText('PAGO CORRECTO')).not.toBeNull()
    expect(JSON.parse(localStorage.getItem(CLAVE_CARRITO))).toEqual([])
  })

  it('deberia mostrar los errores por campo que devuelve el backend al crear la boleta', async () => {
    simularFetch({
      status: 400,
      error: 'Revisa los campos indicados y vuelve a intentarlo',
      detalles: [
        { campo: 'items[0].cantidad', mensaje: 'La cantidad debe ser un número mayor que cero' },
        { campo: 'items[0].productoId', mensaje: 'El identificador del producto es obligatorio' },
      ],
    }, { ok: false, status: 400 })
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify([itemEjemplo]))
    montar()

    escribir('Nombre*', 'Jose')
    escribir('Apellidos*', 'Perez')
    escribir('Correo*', 'jose@correo.cl')
    escribir('Calle*', 'Los Crisantemos 123')
    fireEvent.click(screen.getByRole('button', { name: /pagar ahora/i }))

    expect(await screen.findByText(/items\[0\]\.cantidad: La cantidad debe ser un número mayor que cero/)).not.toBeNull()
    expect(screen.getByText(/items\[0\]\.productoId: El identificador del producto es obligatorio/)).not.toBeNull()
  })
})
