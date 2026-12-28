import { NavLink } from "react-router-dom";
import { navLinks } from "./navLinks";

const Navbar = ({ className = "", onNavigate }) => (
  <nav className={className} aria-label="Main">
    {navLinks.map((link) => (
      <NavLink
        key={link.path}
        to={link.path}
        end
        onClick={onNavigate}
        className={({ isActive }) =>
          `border-b-2 py-1 transition-colors duration-200 hover:text-primary ${
            isActive ? "border-primary text-primary" : "border-transparent"
          }`
        }
      >
        {link.name}
      </NavLink>
    ))}
  </nav>
);

export default Navbar;
