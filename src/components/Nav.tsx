import { NavLink } from 'react-router-dom';

export function Nav() {
  return (
    <nav className="bg-white border-b border-[#E8E6E1] px-8 py-3.5 flex gap-2">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            isActive
              ? 'text-[#4F46E5] bg-[#EEF2FF] font-semibold'
              : 'text-[#6B7280] hover:text-[#3D4451] hover:bg-[#F0EEE9]'
          }`
        }
      >
        Calculadora
      </NavLink>
      <NavLink
        to="/resolver"
        className={({ isActive }) =>
          `px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            isActive
              ? 'text-[#4F46E5] bg-[#EEF2FF] font-semibold'
              : 'text-[#6B7280] hover:text-[#3D4451] hover:bg-[#F0EEE9]'
          }`
        }
      >
        Resolver escalares
      </NavLink>
    </nav>
  );
}
