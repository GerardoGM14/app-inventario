import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productosMock, pedidosMock } from '../data/productos.js';
import { StatCard } from '../components/StatCard.jsx';
import { StockBadge } from '../components/StockBadge.jsx';
import { LoadingSpinner } from '../components/LoadingSpinner.jsx';
import { Icon } from '../components/Icon.jsx';
import './Home.css';

export function Home() {
  const [cargando, setCargando] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => {
      const total = productosMock.length;
      const valorInventario = productosMock.reduce((acc, p) => acc + p.precio * p.stock, 0);
      const stockBajo = productosMock.filter(p => p.stock < 20).length;
      const pedidosAbiertos = pedidosMock.filter(p => p.estado !== 'Recibido').length;

      setStats({ total, valorInventario, stockBajo, pedidosAbiertos });
      setCargando(false);
    }, 300);
    return () => clearTimeout(t);
  }, []);

  if (cargando) return <LoadingSpinner />;

  const recientes = [...productosMock].slice(-5).reverse();
  const alertas = productosMock.filter(p => p.stock < 20).slice(0, 4);

  return (
    <div className="home">
      <section className="home-stats">
        <StatCard titulo="Productos"        valor={stats.total}                         icono="box"   delta="+2 este mes" tendencia="up" />
        <StatCard titulo="Valor inventario" valor={`S/ ${stats.valorInventario.toFixed(0)}`} icono="tag"   delta="+4.2%"        tendencia="up" />
        <StatCard titulo="Stock bajo"       valor={stats.stockBajo}                     icono="alert" delta="Requiere atención" tendencia="down" />
        <StatCard titulo="Pedidos abiertos" valor={stats.pedidosAbiertos}               icono="truck" delta="En curso"     tendencia="neutral" />
      </section>

      <section className="home-grid">
        <div className="card home-card">
          <div className="home-card-head">
            <h2>Productos recientes</h2>
            <Link to="/productos" className="home-link">Ver todos <Icon name="chevron-right" size={14}/></Link>
          </div>
          <ul className="home-list">
            {recientes.map(p => (
              <li key={p.id} className="home-list-item">
                <div>
                  <strong>{p.nombre}</strong>
                  <span className="muted">{p.sku} · {p.categoria}</span>
                </div>
                <span className="mono-price">S/ {p.precio.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card home-card">
          <div className="home-card-head">
            <h2>Alertas de stock</h2>
            <Link to="/productos?disponibles=0" className="home-link">Gestionar <Icon name="chevron-right" size={14}/></Link>
          </div>
          {alertas.length === 0 ? (
            <p className="muted home-empty">Sin alertas. Todo el stock se encuentra en niveles óptimos.</p>
          ) : (
            <ul className="home-list">
              {alertas.map(p => (
                <li key={p.id} className="home-list-item">
                  <div>
                    <strong>{p.nombre}</strong>
                    <span className="muted">{p.proveedor}</span>
                  </div>
                  <StockBadge stock={p.stock} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
