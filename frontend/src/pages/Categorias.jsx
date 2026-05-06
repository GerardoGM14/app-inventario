import { Link } from 'react-router-dom';
import { categoriasMock, productosMock } from '../data/productos.js';
import { Icon } from '../components/Icon.jsx';
import './Categorias.css';

export function Categorias() {
  const stats = categoriasMock.map(c => {
    const items = productosMock.filter(p => p.categoria === c.nombre);
    const stock = items.reduce((s, p) => s + p.stock, 0);
    return { ...c, total: items.length, stock };
  });

  return (
    <div className="categorias">
      <p className="muted categorias-intro">
        Explora el inventario por categorías. Cada tarjeta muestra el total de
        productos y unidades disponibles.
      </p>
      <div className="cat-grid">
        {stats.map(c => (
          <Link key={c.nombre} to={`/productos?cat=${encodeURIComponent(c.nombre)}`} className="cat-card">
            <span className="cat-card-icon"><Icon name="tag" size={18} /></span>
            <div className="cat-card-body">
              <h3>{c.nombre}</h3>
              <span className="muted">{c.total} productos · {c.stock} u.</span>
            </div>
            <Icon name="chevron-right" size={16} />
          </Link>
        ))}
      </div>
    </div>
  );
}
