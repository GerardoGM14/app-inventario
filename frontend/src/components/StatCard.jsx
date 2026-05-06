import { Icon } from './Icon.jsx';
import './StatCard.css';

export function StatCard({ titulo, valor, delta, icono, tendencia = 'neutral' }) {
  return (
    <div className="stat-card">
      <div className="stat-card-head">
        <span className="stat-card-icon"><Icon name={icono} size={16} /></span>
        <span className="stat-card-title">{titulo}</span>
      </div>
      <div className="stat-card-value">{valor}</div>
      {delta && (
        <div className={`stat-card-delta delta-${tendencia}`}>
          <Icon name={tendencia === 'down' ? 'arrow-down' : 'arrow-up'} size={12} />
          <span>{delta}</span>
        </div>
      )}
    </div>
  );
}
