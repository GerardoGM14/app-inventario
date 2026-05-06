import { useState } from 'react';
import { pedidosMock } from '../data/productos.js';
import { PedidoForm } from '../components/PedidoForm.jsx';
import { Toast } from '../components/Toast.jsx';
import { Icon } from '../components/Icon.jsx';
import './Pedidos.css';

const estadoStyle = {
  'Pendiente':   'pendiente',
  'En transito': 'transito',
  'Recibido':    'recibido'
};

const siguienteEstado = {
  'Pendiente':   'En transito',
  'En transito': 'Recibido',
  'Recibido':    null
};

export function Pedidos() {
  const [pedidos, setPedidos] = useState(pedidosMock);
  const [creando, setCreando] = useState(false);
  const [toast, setToast] = useState(null);

  const total = pedidos.reduce((s, p) => s + p.total, 0);

  const notificar = (mensaje, tipo = 'info') => {
    setToast({ mensaje, tipo });
    setTimeout(() => setToast(null), 2500);
  };

  const crear = (pedido) => {
    setPedidos(prev => [pedido, ...prev]);
    notificar(`Pedido ${pedido.id} creado`, 'success');
    setCreando(false);
  };

  const avanzar = (pedido) => {
    const siguiente = siguienteEstado[pedido.estado];
    if (!siguiente) return;
    setPedidos(prev => prev.map(p => p.id === pedido.id ? { ...p, estado: siguiente } : p));
    notificar(`${pedido.id} → ${siguiente}`, 'info');
  };

  return (
    <div className="pedidos">
      <div className="pedidos-summary">
        <div>
          <span className="muted">Pedidos del periodo</span>
          <strong className="pedidos-summary-value">{pedidos.length}</strong>
        </div>
        <div className="pedidos-summary-divider" />
        <div>
          <span className="muted">Importe total</span>
          <strong className="pedidos-summary-value">S/ {total.toFixed(2)}</strong>
        </div>
        <button className="btn btn-primary pedidos-cta" onClick={() => setCreando(true)}>
          <Icon name="plus" size={14} /> Nuevo pedido
        </button>
      </div>

      <div className="pedidos-table card">
        <div className="ped-row ped-head">
          <span>Pedido</span>
          <span>Fecha</span>
          <span>Proveedor</span>
          <span className="num">Items</span>
          <span className="num">Total</span>
          <span>Estado</span>
          <span className="acciones">Acciones</span>
        </div>
        {pedidos.map(p => (
          <div key={p.id} className="ped-row">
            <span className="mono">{p.id}</span>
            <span>{p.fecha}</span>
            <span>{p.proveedor}</span>
            <span className="num">{p.items}</span>
            <span className="num mono-price">S/ {p.total.toFixed(2)}</span>
            <span className={`ped-estado est-${estadoStyle[p.estado]}`}>{p.estado}</span>
            <div className="acciones">
              {siguienteEstado[p.estado] && (
                <button className="btn btn-ghost ped-btn" onClick={() => avanzar(p)}>
                  Marcar {siguienteEstado[p.estado].toLowerCase()}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {creando && <PedidoForm onGuardar={crear} onCancelar={() => setCreando(false)} />}
      {toast && <Toast mensaje={toast.mensaje} tipo={toast.tipo} />}
    </div>
  );
}
