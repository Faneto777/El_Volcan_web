# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

# Pruebas unitarias (Karma + Jasmine)

## Requisitos

Antes de correr los tests hay que tener **Node.js** instalado (la versión LTS, 20 o superior).
Se descarga desde [nodejs.org](https://nodejs.org) o en PowerShell con:

```powershell
winget install OpenJS.NodeJS.LTS
```

Chequear que quedó:
```powershell
node -v
```

## Instalar las dependencias

Las carpetas `node_modules` no se suben al repositorio, así que después de clonar hay que instalar todo:

```powershell
npm ci
```

> En PowerShell puede que tengas que usar `npm.cmd` en vez de `npm`, si tu configuración de ejecución de scripts está restringida.

## Correr los tests

```powershell
npm test
```

Eso levanta Karma en Chrome headless y al final tira algo como:
```
TOTAL: 87 SUCCESS
```

Para ver los tests corriendo en el Chrome normal, en `karma.conf.cjs` cambia:
```js
browsers: ['Chrome'],      // en vez de ChromeHeadless
singleRun: false,
```

## Qué se está probando

La suite cubre 87 casos organizados por archivo:

| Archivo | Casos | Cobertura |
|---|---:|---|
| `src/App.test.js` | 9 | Rutas, catálogo, detalle de producto y carrito |
| `src/Admin.test.js` | 7 | Panel y operaciones CRUD de productos |
| `src/CarritoProvider.test.js` | 2 | Cantidades y total del carrito |
| `src/Auth.test.js` | 9 | Login, registro y errores devueltos por el backend |
| `src/Checkout.test.js` | 5 | Validaciones del formulario, compra y errores del backend |
| `src/CategoriasOfertas.test.js` | 6 | Categorías y ofertas |
| `src/Contacto.test.js` | 2 | Validación y envío de contacto |
| `src/Navbar.test.js` | 6 | Navegación, sesión y contador del carrito |
| `src/Paneles.test.js` | 7 | Paneles de administración, operación y reparto |
| `src/PedidosUsuarios.test.js` | 12 | Pedidos, repartidores y usuarios |
| `src/Personal.test.js` | 1 | Redirección al login |
| `src/ProductoCard.test.js` | 5 | Datos, precio, stock y acciones de producto |
| `src/ProductoService.test.js` | 13 | Catálogo local y errores de validación del API |
| `src/utils/mensajeErrorApi.test.js` | 3 | Errores simples, múltiples y respuestas antiguas |

Total: **87 tests**.
## Cobertura de código

Se mide con `karma-coverage` (Istanbul). `npm test` ahora genera el reporte al final:

```powershell
npm test
```

- Resumen y tabla por archivo: aparecen en la consola.
- Reporte navegable: abrir `coverage/index.html` en el navegador.

> Última ejecución: 71.55 % de statements, 64.56 % de branches, 68.72 % de funciones y 72.16 % de líneas. Falta cobertura principalmente en `Info.jsx`, `AdminSistema.jsx`, `MisCompras.jsx` y `Vendedor.jsx`.

## Otros comandos

```powershell
npm run dev      
npm run build    
npm run lint     
```

## Si algo falla

- **`Cannot start ChromeHeadless`**: instala Chrome y define su ruta antes de correr Karma. En PowerShell:
  ```powershell
  $env:CHROME_BIN = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
  npm test
  ```