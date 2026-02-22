import { NavLink, Outlet } from 'react-router-dom';
import "./Layout.css";
import { FaUser } from "react-icons/fa";

function Layout() {
  return (
    <div className="layout">

      <nav className="navbar">
        <div className="nav-content">

          <NavLink to="/" className="nav-brand">
            Vigo Fitness Club
          </NavLink>

          <div className="nav-links">
            {/* Ícono de persona que lleva al formulario */}
            <NavLink 
              to="RegisterForm" 
              className={({ isActive }) => isActive ? "nav-link icon-link active" : "nav-link icon-link"}
            >
              <FaUser size={24} /> 
            </NavLink>
          </div>

        </div>
      </nav>

      <main className="main-content">
        {/* Aquí se renderizan las rutas hijas */}
        <Outlet />
      </main>

    </div>
  );
}

export default Layout;