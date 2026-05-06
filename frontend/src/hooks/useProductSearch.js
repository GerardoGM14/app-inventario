import { useEffect, useMemo, useState } from 'react';

/**
 * Custom hook que centraliza la búsqueda con debounce, filtros y ordenación.
 * Lo usan varios componentes (catálogo, panel admin, vista por categoría).
 */
export function useProductSearch(productos, opciones = {}) {
  const { debounceMs = 200, categoriaInicial = '' } = opciones;

  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [categoria, setCategoria] = useState(categoriaInicial);
  const [orden, setOrden] = useState('nombre');
  const [soloDisponibles, setSoloDisponibles] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim().toLowerCase()), debounceMs);
    return () => clearTimeout(t);
  }, [query, debounceMs]);

  const resultados = useMemo(() => {
    let r = productos;

    if (debouncedQuery) {
      r = r.filter(p =>
        p.nombre.toLowerCase().includes(debouncedQuery) ||
        p.sku.toLowerCase().includes(debouncedQuery) ||
        p.descripcion.toLowerCase().includes(debouncedQuery) ||
        p.proveedor.toLowerCase().includes(debouncedQuery)
      );
    }

    if (categoria) r = r.filter(p => p.categoria === categoria);
    if (soloDisponibles) r = r.filter(p => p.stock > 0);

    r = [...r].sort((a, b) => {
      switch (orden) {
        case 'precio-asc':  return a.precio - b.precio;
        case 'precio-desc': return b.precio - a.precio;
        case 'stock-asc':   return a.stock - b.stock;
        case 'stock-desc':  return b.stock - a.stock;
        default:            return a.nombre.localeCompare(b.nombre);
      }
    });

    return r;
  }, [productos, debouncedQuery, categoria, orden, soloDisponibles]);

  const limpiar = () => {
    setQuery('');
    setCategoria('');
    setOrden('nombre');
    setSoloDisponibles(false);
  };

  return {
    query, setQuery,
    categoria, setCategoria,
    orden, setOrden,
    soloDisponibles, setSoloDisponibles,
    resultados,
    total: resultados.length,
    limpiar
  };
}
