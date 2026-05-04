import { NavLink } from 'react-router-dom';
import './Nav.css';

export function Nav() {
  return (
    <nav className="nav">
      <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
        Calculadora
      </NavLink>
      <NavLink to="/resolver" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
        Resolver escalares
      </NavLink>
    </nav>
  );
}
