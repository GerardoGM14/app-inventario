import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { productosMock } from '../data/productos.js';
import { StockBadge } from '../components/StockBadge.jsx';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { Icon } from '../components/Icon.jsx';
import './ProductDetail.css';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    setCargando(true);
    const t = setTimeout(() => {
      const p = productosMock.find(x => x.id === Number(id));
      setProducto(p || null);
      setCargando(false);
    }, 200);
    return () => clearTimeout(t);
  }, [id]);

  if (cargando) return <LoadingSpinner />;

  if (!producto) {
    return (
      <div className="detail-notfound">
        <h2>Producto no encontrado</h2>
        <p className="muted">El producto con id <strong>{id}</strong> no existe en el inventario.</p>
        <Link to="/productos" className="btn">Volver al catálogo</Link>
      </div>
    );
  }

  const valorTotal = producto.precio * producto.stock;
  const inicial = producto.nombre.charAt(0).toUpperCase();

  return (
    <div className="detail">
      <button className="btn btn-ghost detail-back" onClick={() => navigate(-1)}>
        <Icon name="chevron-right" size={14} /> Volver
      </button>

      <div className="detail-header">
        <div className="detail-thumb" data-cat={producto.categoria}>
          <span>{inicial}</span>
        </div>
        <div className="detail-meta">
          <span className="detail-sku">{producto.sku}</span>
          <h1 className="detail-name">{producto.nombre}</h1>
          <p className="detail-desc">{producto.descripcion}</p>
          <div className="detail-tags">
            <span className="tag">{producto.categoria}</span>
            <StockBadge stock={producto.stock} />
          </div>
        </div>
        <div className="detail-price-block">
          <span className="muted">Precio unitario</span>
          <strong className="detail-price">S/ {producto.precio.toFixed(2)}</strong>
        </div>
      </div>

      <section className="detail-info">
        <div className="info-row">
          <span className="muted">SKU</span>
          <span className="info-mono">{producto.sku}</span>
        </div>
        <div className="info-row">
          <span className="muted">Categoría</span>
          <span>{producto.categoria}</span>
        </div>
        <div className="info-row">
          <span className="muted">Proveedor</span>
          <span>{producto.proveedor}</span>
        </div>
        <div className="info-row">
          <span className="muted">Ubicación</span>
          <span>{producto.ubicacion}</span>
        </div>
        <div className="info-row">
          <span className="muted">Stock disponible</span>
          <span><strong>{producto.stock}</strong> unidades</span>
        </div>
        <div className="info-row">
          <span className="muted">Valor en inventario</span>
          <span className="info-mono">S/ {valorTotal.toFixed(2)}</span>
        </div>
      </section>
    </div>
  );
}
