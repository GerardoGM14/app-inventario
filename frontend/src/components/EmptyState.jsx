import { Icon } from './Icon.jsx';
import './EmptyState.css';

export function EmptyState({ titulo, mensaje, accion }) {
  return (
    <div className="empty-state">
      <span className="empty-icon"><Icon name="inbox" size={26} /></span>
      <h3 className="empty-title">{titulo}</h3>
      <p className="empty-msg">{mensaje}</p>
      {accion}
    </div>
  );
}
