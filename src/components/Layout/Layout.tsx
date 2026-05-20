import { NavLink, Outlet } from 'react-router-dom';
import {
  Camera,
  Building2,
  CreditCard,
  CalendarDays,
  UserCircle,
} from 'lucide-react';
import './Layout.css';

const navItems = [
  { to: '/missions', label: 'Missions', icon: Camera },
  { to: '/mes-agences', label: 'Agences', icon: Building2 },
  { to: '/paiements', label: 'Paiements', icon: CreditCard },
  { to: '/mes-disponibilites', label: 'Disponibilités', icon: CalendarDays },
  { to: '/profil', label: 'Profil', icon: UserCircle },
];

export default function Layout() {
  return (
    <div className="layout">
      <main className="layout-main">
        <Outlet />
      </main>

      <nav className="bottom-nav">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `bottom-nav-item${isActive ? ' bottom-nav-item--active' : ''}`
            }
          >
            <Icon size={22} strokeWidth={1.8} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
