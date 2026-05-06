import { Icon } from './Icon.jsx';
import './SearchBar.css';

export function SearchBar({ value, onChange, placeholder = 'Buscar...' }) {
  return (
    <div className="searchbar">
      <span className="searchbar-icon"><Icon name="search" size={16} /></span>
      <input
        type="text"
        className="searchbar-input"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button className="searchbar-clear" onClick={() => onChange('')} aria-label="Limpiar">
          ×
        </button>
      )}
    </div>
  );
}
