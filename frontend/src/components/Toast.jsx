import './Toast.css';

export function Toast({ mensaje, tipo = 'info' }) {
  return (
    <div className={`toast toast-${tipo}`} role="status">
      <span>{mensaje}</span>
    </div>
  );
}
