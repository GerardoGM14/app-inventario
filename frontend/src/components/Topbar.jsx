import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Icon } from './Icon.jsx';
import './Topbar.css';

const titulos = {
  '/':            { titulo: 'Inicio',          breadcrumb: ['Panel', 'Inicio'] },
  '/productos':   { titulo: 'Productos',       breadcrumb: ['Catalogo', 'Productos'] },
  '/categorias':  { titulo: 'Categorias',      breadcrumb: ['Catalogo', 'Categorias'] },
  '/pedidos':     { titulo: 'Pedidos',         breadcrumb: ['Operaciones', 'Pedidos'] },
  '/admin':       { titulo: 'Administracion',  breadcrumb: ['Sistema', 'Administracion'] }
};

const almacenes = ['Lima Centro', 'Lima Norte', 'Arequipa', 'Trujillo'];

export function Topbar() {
  const { pathname } = useLocation();
  const base = '/' + (pathname.split('/')[1] || '');
  const meta = titulos[base] || { titulo: 'Detalle', breadcrumb: ['Catalogo', 'Producto'] };

  const [almacen, setAlmacen] = useState('Lima Centro');
  const [abierto, setAbierto] = useState(false);
  const [notifAbierta, setNotifAbierta] = useState(false);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          {meta.breadcrumb.map((b, i) => (
            <span key={i} className="breadcrumb-item">
              {i > 0 && <Icon name="chevron-right" size={14} />}
              <span className={i === meta.breadcrumb.length - 1 ? 'is-current' : ''}>{b}</span>
            </span>
          ))}
        </nav>
        <h1 className="topbar-title">{meta.titulo}</h1>
      </div>

      <div className="topbar-right">
        <div className="topbar-popover-wrap">
          <button
            className="topbar-icon-btn"
            aria-label="Notificaciones"
            onClick={() => setNotifAbierta(v => !v)}
          >
            <Icon name="bell" size={18} />
            <span className="topbar-dot" />
          </button>
          {notifAbierta && (
            <>
              <div className="popover-overlay" onClick={() => setNotifAbierta(false)} />
              <div className="popover">
                <div className="popover-head">Notificaciones</div>
                <div className="popover-item">
                  <strong>Stock bajo</strong>
                  <span className="muted">Sierra circular 7-1/4" — 8 u.</span>
                </div>
                <div className="popover-item">
                  <strong>Pedido recibido</strong>
                  <span className="muted">PED-2026-001 confirmado</span>
                </div>
                <div className="popover-item">
                  <strong>Nuevo proveedor</strong>
                  <span className="muted">Makita registrado</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="topbar-divider" />

        <div className="topbar-popover-wrap">
          <button className="topbar-meta-btn" onClick={() => setAbierto(v => !v)}>
            <div className="topbar-meta">
              <span className="topbar-meta-label">Almacén</span>
              <span className="topbar-meta-value">{almacen}</span>
            </div>
            <Icon name="chevron-down" size={14} />
          </button>
          {abierto && (
            <>
              <div className="popover-overlay" onClick={() => setAbierto(false)} />
              <div className="popover popover-right">
                <div className="popover-head">Cambiar almacén</div>
                {almacenes.map(a => (
                  <button
                    key={a}
                    className={'popover-option' + (a === almacen ? ' is-active' : '')}
                    onClick={() => { setAlmacen(a); setAbierto(false); }}
                  >
                    <span>{a}</span>
                    {a === almacen && <Icon name="check" size={14} />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
