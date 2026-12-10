import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { supabase } from '../lib/supabase'
import '../styles/Login.css'

function Registro() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')

  const navigate = useNavigate()

  async function registrarUsuario(e) {
    e.preventDefault()
    setError('')
    setMensaje('')

    const { data, error } = await supabase.auth.signUp({
      email,
      password
    })

    if (error) {
      setError(error.message)
    } else if (data.session) {
      navigate('/', { replace: true })
    } else {
      setMensaje('Revisa tu correo para confirmar tu cuenta.')
    }
  }

  return (
    <div className="pagina-login">
      <h1>Crear cuenta en Teitos</h1>

      <form onSubmit={registrarUsuario}>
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
          minLength={8}
          required
        />

        <button type="submit">
          Crear cuenta
        </button>

        {error && <p>{error}</p>}
        {mensaje && <p role="status">{mensaje}</p>}
      </form>

      <p>
        ¿Ya tienes cuenta?
        <Link to="/login"> Iniciar sesión</Link>
      </p>
    </div>
  )
}

export default Registro