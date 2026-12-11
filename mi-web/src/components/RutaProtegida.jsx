
import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import { supabase } from '../lib/supabase'

export default function RutaProtegida({ children }) {
  const [sesion, setSesion] = useState(null)
  const [cargando, setCargando] = useState(true)
  const location = useLocation()

  useEffect(() => {
    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((evento, session) => {
        setSesion(session)
        setCargando(false)
      })

    return () => subscription.unsubscribe()
  }, [])

  if (cargando) {
    return <p>Comprobando sesión...</p>
  }

  if (!sesion) {
    return (
      <Navigate
        to="/login"
        state={{ desde: location.pathname + location.search }}
        replace
      />
    )
  }

  return children
}
