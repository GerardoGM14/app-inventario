import { useState } from 'react';
import { productosMock } from '../data/productos.js';

const proveedores = [...new Set(productosMock.map(p => p.proveedor))];

export function PedidoForm({ onGuardar, onCancelar }) {
  const [proveedor, setProveedor] = useState('');
  const [items, setItems] = useState('');
  const [total, setTotal] = useState('');
  const [errores, setErrores] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    const itemsNum = parseInt(items, 10);
    const totalNum = parseFloat(total);
    if (!proveedor) err.proveedor = 'Selecciona un proveedor';
    if (isNaN(itemsNum) || itemsNum <= 0) err.items = 'Cantidad mayor a 0';
    if (isNaN(totalNum) || totalNum <= 0) err.total = 'Total mayor a 0';
    setErrores(err);
    if (Object.keys(err).length > 0) return;

    const id = `PED-2026-${String(Math.floor(Math.random() * 900) + 100)}`;
    const fecha = new Date().toISOString().slice(0, 10);
    onGuardar({ id, fecha, proveedor, items: itemsNum, total: totalNum, estado: 'Pendiente' });
  };

  return (
    <div className="modal-backdrop" onClick={onCancelar}>
      <form className="modal" onClick={e => e.stopPropagation()} onSubmit={submit}>
        <header className="modal-head">
          <h2>Nuevo pedido a distribuidor</h2>
          <button type="button" className="modal-close" onClick={onCancelar} aria-label="Cerrar">×</button>
        </header>

        <div className="modal-body">
          <div className="form-field">
            <label className="label">Proveedor</label>
            <select className="input" value={proveedor} onChange={e => setProveedor(e.target.value)}>
              <option value="">Selecciona...</option>
              {proveedores.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            {errores.proveedor && <span className="form-error">{errores.proveedor}</span>}
          </div>

          <div className="form-row">
            <div className="form-field">
              <label className="label">Items (cantidad de SKU)</label>
              <input type="number" className="input" value={items} onChange={e => setItems(e.target.value)} />
              {errores.items && <span className="form-error">{errores.items}</span>}
            </div>
            <div className="form-field">
              <label className="label">Total (S/)</label>
              <input type="number" step="0.01" className="input" value={total} onChange={e => setTotal(e.target.value)} />
              {errores.total && <span className="form-error">{errores.total}</span>}
            </div>
          </div>
        </div>

        <footer className="modal-foot">
          <button type="button" className="btn" onClick={onCancelar}>Cancelar</button>
          <button type="submit" className="btn btn-primary">Crear pedido</button>
        </footer>
      </form>
    </div>
  );
}
