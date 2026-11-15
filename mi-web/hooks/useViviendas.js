
import { useEffect, useState } from 'react'
import { obtenerViviendas } from '../api/solicitudes'

export function useViviendas() {
  const [viviendas, setViviendas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const cargarViviendas = async () => {
      try {
        setLoading(true)
        setError(null)

        const data = await obtenerViviendas()
        setViviendas(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    cargarViviendas()
  }, [])

  return {
    viviendas,
    loading,
    error,
  }
}
