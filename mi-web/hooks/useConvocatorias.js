
import { useEffect, useState } from 'react'
import { obtenerConvocatorias } from '../api/solicitudes'

export function useConvocatorias() {
  const [convocatorias, setConvocatorias] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    obtenerConvocatorias()
      .then((datos) => {
        setConvocatorias(datos)
        setError(false)
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  return {
    convocatorias,
    loading,
    error,
  }
}
