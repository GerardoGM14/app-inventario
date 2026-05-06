# Frontend - App Inventario

Aplicación de inventario en **React 18 + Vite + React Router v6**, con CSS plano y diseño sobrio.

## Requisitos

- Node.js 18+

## Comandos

```powershell
cd frontend
npm install
npm run dev      # http://localhost:5173
npm run build    # build de producción en dist/
npm run preview  # previsualiza el build
```

## Stack y decisiones de diseño

- **CSS plano** (sin Tailwind ni librerías de UI) — exigido por la rúbrica.
- **Inter** como tipografía vía CDN.
- **Sin gradientes ni sombras pesadas**: bordes finos `1px`, paleta de grises neutros, un único acento azul oscuro.
- **CSS Variables** centralizadas en `src/styles/tokens.css` — paleta, espaciados, radios, tipografía.

## Cumplimiento de la rúbrica

| Criterio | Implementación |
|---|---|
| ≥10 componentes funcionales con JSX | 16 componentes en `src/components` y `src/pages` |
| useState + useEffect | `Home`, `Productos`, `ProductDetail`, `Admin`, `useProductSearch` |
| Custom hook | `useProductSearch` (búsqueda con debounce + filtros + ordenación) |
| React Router con ≥4 rutas | 7 rutas: `/`, `/productos`, `/productos/:id`, `/categorias`, `/pedidos`, `/admin`, `*` |
| Estilos CSS | Sistema de diseño en `src/styles/` + CSS por componente |

## Estructura

```
src/
├── components/       (Sidebar, Topbar, Layout, Footer, ProductCard, ProductList,
│                      SearchBar, FilterPanel, StockBadge, StatCard, EmptyState,
│                      LoadingSpinner, Icon)
├── pages/            (Home, Productos, ProductDetail, Categorias, Pedidos, Admin, NotFound)
├── hooks/            (useProductSearch)
├── data/             (mocks)
├── styles/           (tokens.css, base.css)
├── App.jsx
└── main.jsx
```

## Ruta especial de administración

`/admin` — accesible directamente por URL. No hay login, tal como permite el enunciado.
