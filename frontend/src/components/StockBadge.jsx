import './StockBadge.css';

export function StockBadge({ stock }) {
  let estado, label;
  if (stock === 0) { estado = 'agotado'; label = 'Agotado'; }
  else if (stock < 20) { estado = 'bajo'; label = `${stock} u. (bajo)`; }
  else { estado = 'ok'; label = `${stock} u.`; }

  return <span className={`stock-badge stock-${estado}`}>{label}</span>;
}
