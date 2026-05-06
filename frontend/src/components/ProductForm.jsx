import { useEffect, useState } from 'react';
import { categoriasMock } from '../data/productos.js';
import './ProductForm.css';

const vacio = {
  sku: '', nombre: '', descripcion: '',
  categoria: '', precio: '', stock: '',
  proveedor: '', ubicacion: ''
};

export function ProductForm({ inicial, onGuardar, onCancelar }) {
  const [form, setForm] = useState(vacio);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (inicial) {
      setForm({
        ...inicial,
        precio: String(inicial.precio),
        stock: String(inicial.stock)
      });
    } else {
      setForm(vacio);
    }
    setErrores({});
  }, [inicial]);

  const set = (campo, valor) => setForm(f => ({ ...f, [campo]: valor }));

  const validar = () => {
    const e = {};
    if (!form.sku.trim()) e.sku = 'Requerido';
    if (!form.nombre.trim()) e.nombre = 'Requerido';
    if (!form.categoria) e.categoria = 'Selecciona una categoría';
    const precio = parseFloat(form.precio);
    const stock = parseInt(form.stock, 10);
    if (isNaN(precio) || precio <= 0) e.precio = 'Precio mayor a 0';
    if (isNaN(stock) || stock < 0) e.stock = 'Stock no negativo';
    setErrores(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validar()) return;
    onGuardar({
      ...form,
      precio: parseFloat(form.precio),
      stock: parseInt(form.stock, 10)
    });
  };

  return (
    <div className="modal-backdrop" onClick={onCancelar}>
      <form className="modal" onClick={e => e.stopPropagation()} onSubmit={submit}>
        <header className="modal-head">
          <h2>{inicial ? 'Editar producto' : 'Nuevo producto'}</h2>
          <button type="button" className="modal-close" onClick={onCancelar} aria-label="Cerrar">×</button>
        </header>

        <div className="modal-body">
          <div className="form-row">
            <div className="form-field">
              <label className="label">SKU</label>
              <input className="input" value={form.sku} onChange={e => set('sku', e.target.value)} />
              {errores.sku && <span className="form-error">{errores.sku}</span>}
            </div>
            <div className="form-field">
              <label className="label">Categoría</label>
              <select className="input" value={form.categoria} onChange={e => set('categoria', e.target.value)}>
                <option value="">Selecciona...</option>
                {categoriasMock.map(c => <option key={c.nombre} value={c.nombre}>{c.nombre}</option>)}
              </select>
              {errores.categoria && <span className="form-error">{errores.categoria}</span>}
            </div>
          </div>

          <div className="form-field">
            <label className="label">Nombre</label>
            <input className="input" value={form.nombre} onChange={e => set('nombre', e.target.value)} />
            {errores.nombre && <span className="form-error">{errores.nombre}</span>}
          </div>

          <div className="form-field">
            <label className="label">Descripción</label>
            <input className="input" value={form.descripcion} onChange={e => set('descripcion', e.target.value)} />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label className="label">Precio (S/)</label>
              <input type="number" step="0.01" className="input" value={form.precio} onChange={e => set('precio', e.target.value)} />
              {errores.precio && <span className="form-error">{errores.precio}</span>}
            </div>
            <div className="form-field">
              <label className="label">Stock</label>
              <input type="number" className="input" value={form.stock} onChange={e => set('stock', e.target.value)} />
              {errores.stock && <span className="form-error">{errores.stock}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label className="label">Proveedor</label>
              <input className="input" value={form.proveedor} onChange={e => set('proveedor', e.target.value)} />
            </div>
            <div className="form-field">
              <label className="label">Ubicación</label>
              <input className="input" value={form.ubicacion} onChange={e => set('ubicacion', e.target.value)} />
            </div>
          </div>
        </div>

        <footer className="modal-foot">
          <button type="button" className="btn" onClick={onCancelar}>Cancelar</button>
          <button type="submit" className="btn btn-primary">{inicial ? 'Guardar cambios' : 'Crear producto'}</button>
        </footer>
      </form>
    </div>
  );
}
