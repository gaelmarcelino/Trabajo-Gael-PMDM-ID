
import { Link, NavLink } from 'react-router'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

function Cabecera() {
  const [usuario, setUsuario] = useState(null)
  const [cargandoSesion, setCargandoSesion] = useState(true)
  const [cerrandoSesion, setCerrandoSesion] = useState(false)
  const [errorSesion, setErrorSesion] = useState('')
  const [menuAbierto, setMenuAbierto] = useState(false)

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange(
      (_evento, sesion) => {
        setUsuario(sesion?.user ?? null)
        setCargandoSesion(false)
      }
    )

    return () => data.subscription.unsubscribe()
  }, [])

  async function cerrarSesion() {
    setCerrandoSesion(true)
    setErrorSesion('')

    const { error } = await supabase.auth.signOut()

    setCerrandoSesion(false)

    if (error) {
      setErrorSesion('No se pudo cerrar la sesión.')
    } else {
      setUsuario(null)
      setMenuAbierto(false)
    }
  }

  const nombreUsuario =
    usuario?.user_metadata?.full_name ||
    usuario?.user_metadata?.name ||
    usuario?.email?.split('@')[0] ||
    'Mi cuenta'

  const fotoUsuario =
    usuario?.user_metadata?.avatar_url ||
    usuario?.user_metadata?.picture

  return (
    <header className="cabecera">

      <Link className="logo-teitos" to="/">
        Teitos
      </Link>

      <nav className="navegacion" aria-label="Navegación principal">

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? 'enlace-activo' : ''
          }
        >
          Inicio
        </NavLink>

        <NavLink
          to="/viviendas"
          className={({ isActive }) =>
            isActive ? 'enlace-activo' : ''
          }
        >
          Buscar vivienda
        </NavLink>

        <Link to="/#convocatorias">
          Convocatorias
        </Link>

        <NavLink
          to="/mi-solicitud"
          className={({ isActive }) =>
            isActive ? 'enlace-activo' : ''
          }
        >
          Mi solicitud
        </NavLink>

      </nav>

      <div className="cuenta-cabecera" aria-busy={cargandoSesion}>

        {cargandoSesion ? (
          <span>Cargando...</span>
        ) : usuario ? (

          <div className="contenedor-cuenta">

            <button
              type="button"
              className="boton-usuario"
              onClick={() => setMenuAbierto(!menuAbierto)}
              aria-expanded={menuAbierto}
            >

              {fotoUsuario ? (
                <img
                  src={fotoUsuario}
                  alt="Foto de perfil"
                  className="avatar-usuario"
                />
              ) : (
                <div className="avatar-inicial">
                  {nombreUsuario.charAt(0).toUpperCase()}
                </div>
              )}

              <span>{nombreUsuario.split(' ')[0]}</span>

              <span className="flecha-cuenta">
                {menuAbierto ? '▴' : '▾'}
              </span>

            </button>

            {menuAbierto && (
              <div className="menu-cuenta">

                <div className="informacion-cuenta">
                  <strong>{nombreUsuario}</strong>
                  <span>{usuario.email}</span>
                  <small>Sesión iniciada</small>
                </div>

                <div className="separador-cuenta" />

                <Link
                  to="/mi-solicitud"
                  className="opcion-cuenta"
                  onClick={() => setMenuAbierto(false)}
                >
                  Mis solicitudes
                </Link>

                <div className="separador-cuenta" />

                <button
                  type="button"
                  className="boton-cerrar-sesion"
                  onClick={cerrarSesion}
                  disabled={cerrandoSesion}
                >
                  {cerrandoSesion
                    ? 'Cerrando sesión...'
                    : 'Cerrar sesión'}
                </button>

                {errorSesion && (
                  <span role="alert">{errorSesion}</span>
                )}

              </div>
            )}

          </div>

        ) : (

          <Link className="boton boton-cabecera" to="/login">
            Iniciar sesión
          </Link>

        )}

      </div>

    </header>
  )
}

export default Cabecera

