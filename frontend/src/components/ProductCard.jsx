import { Link } from 'react-router-dom';
import { StockBadge } from './StockBadge.jsx';
import './ProductCard.css';

export function ProductCard({ producto }) {
  const inicial = producto.nombre.charAt(0).toUpperCase();
  return (
    <Link to={`/productos/${producto.id}`} className="product-card">
      <div className="product-card-thumb" data-cat={producto.categoria}>
        <span>{inicial}</span>
      </div>
      <div className="product-card-body">
        <span className="product-card-sku">{producto.sku}</span>
        <h3 className="product-card-name">{producto.nombre}</h3>
        <p className="product-card-desc">{producto.descripcion}</p>
      </div>
      <div className="product-card-foot">
        <span className="product-card-price">S/ {producto.precio.toFixed(2)}</span>
        <StockBadge stock={producto.stock} />
      </div>
    </Link>
  );
}
