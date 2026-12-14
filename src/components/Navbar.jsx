import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="container">
        <NavLink to="/" className="brand">Tablón</NavLink>
        <NavLink to="/usuarios">Usuarios</NavLink>
        <NavLink to="/publicaciones">Publicaciones</NavLink>
      </nav>
    </header>
  );
}
