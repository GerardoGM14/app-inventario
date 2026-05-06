import { NavLink } from 'react-router-dom';
import { Icon } from './Icon.jsx';
import './Sidebar.css';

const items = [
  { to: '/',           icon: 'home',  label: 'Inicio' },
  { to: '/productos',  icon: 'box',   label: 'Productos' },
  { to: '/categorias', icon: 'tag',   label: 'Categorias' },
  { to: '/pedidos',    icon: 'truck', label: 'Pedidos' }
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="sidebar-brand-mark"><Icon name="logo" size={20} /></span>
        <div className="sidebar-brand-text">
          <strong>Inventario</strong>
          <span>Almacén</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <p className="sidebar-section">Navegación</p>
        {items.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' is-active' : '')
            }
          >
            <Icon name={item.icon} size={17} />
            <span>{item.label}</span>
          </NavLink>
        ))}

        <p className="sidebar-section">Sistema</p>
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            'sidebar-link' + (isActive ? ' is-active' : '')
          }
        >
          <Icon name="gear" size={17} />
          <span>Administración</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <span className="sidebar-user-avatar"><Icon name="user" size={16} /></span>
          <div className="sidebar-user-text">
            <strong>Cindy</strong>
            <span>Operador</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
