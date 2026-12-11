
import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router'
import { supabase } from '../lib/supabase'
import '../styles/Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const desde = location.state?.desde || '/'

  async function iniciarSesion(e) {
    e.preventDefault()
    setError('')

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      setError(error.message)
    } else {
      navigate(desde, { replace: true })
    }
  }

  async function iniciarSesionGoogle() {
    setError('')

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + desde
      }
    })

    if (error) {
      setError(error.message)
    }
  }

  return (
    <div className="pagina-login">
      <h1>Iniciar sesión en Teitos</h1>

      <form onSubmit={iniciarSesion}>
        <label>Correo electrónico</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Contraseña</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">
          Iniciar sesión
        </button>

        <button
          type="button"
          className="boton-google"
          onClick={iniciarSesionGoogle}
        >
          <img
            src="https://www.google.com/favicon.ico"
            alt=""
          />
          Iniciar sesión con Google
        </button>

        <p>
          ¿No tienes cuenta?
          <Link to="/registro" state={{ desde }}>
            {' '}Registrarse
          </Link>
        </p>

        {error && <p>{error}</p>}
      </form>
    </div>
  )
}

export default Login
