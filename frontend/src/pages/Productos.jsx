import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productosMock } from '../data/productos.js';
import { useProductSearch } from '../hooks/useProductSearch.js';
import { SearchBar } from '../components/SearchBar.jsx';
import { FilterPanel } from '../components/FilterPanel.jsx';
import { ProductList } from '../components/ProductList.jsx';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import './Productos.css';

export function Productos() {
  const [cargando, setCargando] = useState(true);
  const [productos, setProductos] = useState([]);
  const [params, setParams] = useSearchParams();

  useEffect(() => {
    const t = setTimeout(() => {
      setProductos(productosMock);
      setCargando(false);
    }, 250);
    return () => clearTimeout(t);
  }, []);

  const search = useProductSearch(productos, {
    categoriaInicial: params.get('cat') || ''
  });

  // Sincroniza la categoría seleccionada con la URL
  useEffect(() => {
    if (search.categoria) {
      setParams({ cat: search.categoria }, { replace: true });
    } else if (params.get('cat')) {
      setParams({}, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search.categoria]);

  return (
    <div className="productos-page">
      <div className="productos-toolbar">
        <SearchBar
          value={search.query}
          onChange={search.setQuery}
          placeholder="Buscar por nombre, SKU, proveedor..."
        />
        <span className="productos-count muted">
          {search.total} {search.total === 1 ? 'producto' : 'productos'}
        </span>
      </div>

      <FilterPanel
        categoria={search.categoria}
        setCategoria={search.setCategoria}
        orden={search.orden}
        setOrden={search.setOrden}
        soloDisponibles={search.soloDisponibles}
        setSoloDisponibles={search.setSoloDisponibles}
        onLimpiar={search.limpiar}
      />

      {cargando ? <LoadingSpinner /> : <ProductList productos={search.resultados} />}
    </div>
  );
}
