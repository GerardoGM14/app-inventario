import { useState } from 'react';
import { productosMock } from '../data/productos.js';
import { useProductSearch } from '../hooks/useProductSearch.js';
import { SearchBar } from '../components/SearchBar.jsx';
import { StockBadge } from '../components/StockBadge.jsx';
import { ProductForm } from '../components/ProductForm.jsx';
import { Toast } from '../components/Toast.jsx';
import { Icon } from '../components/Icon.jsx';
import './Admin.css';

export function Admin() {
  const [productos, setProductos] = useState(productosMock);
  const [editando, setEditando] = useState(null);
  const [creando, setCreando] = useState(false);
  const [toast, setToast] = useState(null);
  const search = useProductSearch(productos, { debounceMs: 150 });

  const notificar = (mensaje, tipo = 'info') => {
    setToast({ mensaje, tipo });
    setTimeout(() => setToast(null), 2500);
  };

  const eliminar = (p) => {
    if (confirm(`¿Eliminar "${p.nombre}" del inventario?`)) {
      setProductos(prev => prev.filter(x => x.id !== p.id));
      notificar(`Producto ${p.sku} eliminado`, 'danger');
    }
  };

  const guardar = (datos) => {
    if (editando) {
      setProductos(prev => prev.map(p => p.id === editando.id ? { ...p, ...datos } : p));
      notificar(`Producto ${datos.sku} actualizado`, 'success');
      setEditando(null);
    } else {
      const nuevoId = Math.max(0, ...productos.map(p => p.id)) + 1;
      setProductos(prev => [...prev, { id: nuevoId, ...datos }]);
      notificar(`Producto ${datos.sku} creado`, 'success');
      setCreando(false);
    }
  };

  return (
    <div className="admin">
      <div className="admin-header card">
        <div className="admin-header-text">
          <h2>Panel de administración</h2>
          <p className="muted">
            Gestiona el catálogo: añade, edita o retira productos del inventario.
            Esta sección está reservada al equipo operativo.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setCreando(true)}>
          <Icon name="plus" size={14} /> Nuevo producto
        </button>
      </div>

      <div className="admin-toolbar">
        <SearchBar
          value={search.query}
          onChange={search.setQuery}
          placeholder="Buscar por SKU, nombre o proveedor..."
        />
        <span className="muted admin-count">{search.total} resultados</span>
      </div>

      <div className="admin-table card">
        <div className="admin-row admin-head">
          <span>SKU</span>
          <span>Producto</span>
          <span>Categoría</span>
          <span className="num">Precio</span>
          <span>Stock</span>
          <span className="acciones">Acciones</span>
        </div>
        {search.resultados.map(p => (
          <div key={p.id} className="admin-row">
            <span className="mono">{p.sku}</span>
            <div className="admin-prod">
              <strong>{p.nombre}</strong>
              <span className="muted">{p.proveedor}</span>
            </div>
            <span>{p.categoria}</span>
            <span className="num mono-price">S/ {p.precio.toFixed(2)}</span>
            <span><StockBadge stock={p.stock} /></span>
            <div className="acciones">
              <button className="icon-btn" aria-label="Editar" onClick={() => setEditando(p)}>
                <Icon name="edit" size={14} />
              </button>
              <button className="icon-btn icon-btn-danger" aria-label="Eliminar" onClick={() => eliminar(p)}>
                <Icon name="trash" size={14} />
              </button>
            </div>
          </div>
        ))}
        {search.resultados.length === 0 && (
          <div className="admin-empty muted">Sin resultados.</div>
        )}
      </div>

      {(creando || editando) && (
        <ProductForm
          inicial={editando}
          onGuardar={guardar}
          onCancelar={() => { setCreando(false); setEditando(null); }}
        />
      )}

      {toast && <Toast mensaje={toast.mensaje} tipo={toast.tipo} />}
    </div>
  );
}
