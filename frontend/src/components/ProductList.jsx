import { ProductCard } from './ProductCard.jsx';
import { EmptyState } from './EmptyState.jsx';
import './ProductList.css';

export function ProductList({ productos }) {
  if (productos.length === 0) {
    return <EmptyState
      titulo="Sin resultados"
      mensaje="Prueba ajustando los filtros o el término de búsqueda."
    />;
  }
  return (
    <div className="product-grid">
      {productos.map(p => <ProductCard key={p.id} producto={p} />)}
    </div>
  );
}
