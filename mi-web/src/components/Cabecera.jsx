
import { Link, NavLink } from 'react-router'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

function Cabecera() {
  const [usuario, setUsuario] = useState(null)

useEffect(() => {
  supabase.auth.getSession().then(({ data }) => {
    setUsuario(data.session?.user ?? null)
  })

  const { data } = supabase.auth.onAuthStateChange(
    (event, session) => {
      setUsuario(session?.user ?? null)
    }
  )

  return () => data.subscription.unsubscribe()
}, [])

async function cerrarSesion() {
  const { error } = await supabase.auth.signOut()

  if (error) {
    alert(error.message)
  }
}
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

         <NavLink to="/viviendas">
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

      <Link className="boton boton-principal" to="/login">
  Iniciar sesión
</Link>
    </header>
  )
}

export default Cabecera
