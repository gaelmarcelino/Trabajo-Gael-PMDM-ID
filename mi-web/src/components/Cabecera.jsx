
import { Link, NavLink } from 'react-router'

function Cabecera() {
  return (
    <header className="cabecera">
      <Link className="logo-teitos" to="/">
        Teitos
      </Link>

      <nav className="navegacion" aria-label="Navegación principal">
        <NavLink
          to="/"
          end
          className={({ isActive }) => isActive ? 'enlace-activo' : ''}
        >
          Inicio
        </NavLink>

        <NavLink
          to="/viviendas"
          className={({ isActive }) => isActive ? 'enlace-activo' : ''}
        >
          Buscar vivienda
        </NavLink>

        <Link to="/#convocatorias">
          Convocatorias
        </Link>

        <NavLink
          to="/mi-solicitud"
          className={({ isActive }) => isActive ? 'enlace-activo' : ''}
        >
          Mi solicitud
        </NavLink>
      </nav>

      <Link className="boton boton-principal" to="/viviendas">
        Buscar vivienda
      </Link>
    </header>
  )
}

export default Cabecera
