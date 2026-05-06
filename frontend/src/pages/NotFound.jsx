import { Link } from 'react-router-dom';
import './NotFound.css';

export function NotFound() {
  return (
    <div className="notfound">
      <span className="notfound-code">404</span>
      <h2>Página no encontrada</h2>
      <p className="muted">La ruta que intentas visitar no existe o fue movida.</p>
      <Link to="/" className="btn">Volver al inicio</Link>
    </div>
  );
}
