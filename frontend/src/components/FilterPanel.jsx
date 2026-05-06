import { categoriasMock } from '../data/productos.js';
import './FilterPanel.css';

export function FilterPanel({
  categoria, setCategoria,
  orden, setOrden,
  soloDisponibles, setSoloDisponibles,
  onLimpiar
}) {
  return (
    <div className="filter-panel">
      <div className="filter-group">
        <label className="label">Categoría</label>
        <select className="input" value={categoria} onChange={e => setCategoria(e.target.value)}>
          <option value="">Todas las categorías</option>
          {categoriasMock.map(c => (
            <option key={c.nombre} value={c.nombre}>{c.nombre}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="label">Ordenar por</label>
        <select className="input" value={orden} onChange={e => setOrden(e.target.value)}>
          <option value="nombre">Nombre (A-Z)</option>
          <option value="precio-asc">Precio (menor primero)</option>
          <option value="precio-desc">Precio (mayor primero)</option>
          <option value="stock-asc">Stock (menor primero)</option>
          <option value="stock-desc">Stock (mayor primero)</option>
        </select>
      </div>

      <label className="filter-check">
        <input
          type="checkbox"
          checked={soloDisponibles}
          onChange={e => setSoloDisponibles(e.target.checked)}
        />
        <span>Solo disponibles</span>
      </label>

      <button className="btn btn-ghost filter-clear" onClick={onLimpiar}>
        Restablecer
      </button>
    </div>
  );
}
