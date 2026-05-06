import './LoadingSpinner.css';

export function LoadingSpinner({ texto = 'Cargando...' }) {
  return (
    <div className="loading">
      <span className="loading-spinner" aria-hidden="true" />
      <span className="loading-text">{texto}</span>
    </div>
  );
}
