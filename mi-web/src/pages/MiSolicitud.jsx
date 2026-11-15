
import { Link } from 'react-router'
import { useState } from 'react'
import './MiSolicitud.css'

import {
  obtenerSolicitud,
  obtenerConvocatorias,
  modificarSolicitud,
  eliminarSolicitud
} from '../../api/solicitudes'

export default function MiSolicitud() {
  const [id, setId] = useState(
    () => localStorage.getItem('teitosSolicitudId') || ''
  )

  const [solicitud, setSolicitud] = useState(null)
  const [puedeModificar, setPuedeModificar] = useState(false)
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [cargando, setCargando] = useState(false)

  async function comprobarConvocatoria(datos) {
    const convocatorias = await obtenerConvocatorias()

    const convocatoria = convocatorias.find(
      c => String(c.id) === String(datos.convocatoriaId)
    )

    if (!convocatoria) {
      throw new Error('No se encontró la convocatoria')
    }

    return String(convocatoria.estado).trim().toLowerCase() === 'abierta'
  }

  async function buscarSolicitud() {
    setError('')
    setMensaje('')
    setSolicitud(null)
    setCargando(true)

    try {
      if (!id.trim()) {
        throw new Error('Introduce un identificador')
      }

      const resultado = await obtenerSolicitud(id.trim())
      const abierta = await comprobarConvocatoria(resultado)

      setSolicitud(resultado)
      setPuedeModificar(abierta)

      localStorage.setItem(
        'teitosSolicitudId',
        String(resultado.id)
      )
    } catch (e) {
      setError(e.message)
    } finally {
      setCargando(false)
    }
  }

  function actualizarCampo(campo, valor) {
    setSolicitud(anterior => ({
      ...anterior,
      [campo]: valor
    }))
  }

  function validarDatos() {
    if (!solicitud.nombre?.trim() || !solicitud.apellidos?.trim()) {
      throw new Error('El nombre y los apellidos son obligatorios')
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(solicitud.email || '')) {
      throw new Error('Introduce un correo electrónico válido')
    }

    if (!/^[0-9]{9}$/.test(String(solicitud.telefono || '').trim())) {
      throw new Error('Introduce un teléfono de 9 números')
    }
  }

  async function guardarCambios() {
    setError('')
    setMensaje('')
    setCargando(true)

    try {
      const abierta = await comprobarConvocatoria(solicitud)

      if (!abierta) {
        setPuedeModificar(false)
        throw new Error(
          'No puedes modificar una solicitud de una convocatoria cerrada'
        )
      }

      validarDatos()

      const resultado = await modificarSolicitud(
        solicitud.id,
        solicitud
      )

      setSolicitud(resultado)
      setMensaje('Solicitud modificada correctamente')
    } catch (e) {
      setError(e.message)
    } finally {
      setCargando(false)
    }
  }

  async function retirarSolicitud() {
    if (!window.confirm('¿Seguro que quieres retirar esta solicitud?')) {
      return
    }

    setError('')
    setMensaje('')
    setCargando(true)

    try {
      await eliminarSolicitud(solicitud.id)

      setSolicitud(null)
      setId('')
      localStorage.removeItem('teitosSolicitudId')

      setMensaje('Solicitud retirada correctamente')
    } catch (e) {
      setError(e.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="pagina-mi-solicitud">
      <div className="contenedor-mi-solicitud">

        {/* Navegación superior */}
        <div className="navegacion-mi-solicitud">
          <Link to="/" className="boton-volver-mi-solicitud">
            <span aria-hidden="true">←</span>
            Volver al inicio
          </Link>

          <span className="marca-mi-solicitud">
            TEITOS · PORTAL DE VIVIENDA
          </span>
        </div>

        {/* Encabezado */}
        <header className="encabezado-mi-solicitud">
          <h1>Mi solicitud</h1>
          <p>Consulta, modifica o retira tu solicitud de vivienda.</p>
        </header>

        {/* Buscar solicitud */}
        <section className="tarjeta-mi-solicitud">
          <h2>Buscar solicitud</h2>

          <div className="buscar-mi-solicitud">
            <div className="campo-mi-solicitud">
              <label htmlFor="id-solicitud">
                Identificador de solicitud
              </label>

              <input
                id="id-solicitud"
                value={id}
                onChange={e => setId(e.target.value)}
                placeholder="Introduce tu ID"
              />
            </div>

            <button
              type="button"
              className="boton-mi-solicitud"
              onClick={buscarSolicitud}
              disabled={cargando || !id.trim()}
            >
              {cargando ? 'Cargando...' : 'Buscar'}
            </button>
          </div>
        </section>

        {cargando && (
          <p role="status">Cargando...</p>
        )}

        {error && (
          <p
            role="alert"
            className="mensaje-mi-solicitud error-mi-solicitud"
          >
            {error}
          </p>
        )}

        {mensaje && (
          <p
            role="status"
            className="mensaje-mi-solicitud exito-mi-solicitud"
          >
            {mensaje}
          </p>
        )}

        {/* Datos de la solicitud */}
        {solicitud && (
          <section className="tarjeta-mi-solicitud">
            <h2>Datos de la solicitud</h2>

            <div className="info-mi-solicitud">
              <span>
                <strong>ID:</strong> {solicitud.id}
              </span>

              <span>
                <strong>Convocatoria:</strong>{' '}
                {solicitud.convocatoriaId}
              </span>

              <span>
                {puedeModificar
                  ? 'Convocatoria abierta'
                  : 'Convocatoria no abierta'}
              </span>
            </div>

            {!puedeModificar && (
              <p role="status">
                Puedes consultar o retirar esta solicitud,
                pero no modificarla.
              </p>
            )}

            {/* Formulario de modificación */}
            <div className="grid-mi-solicitud">
              {[
                ['nombre', 'Nombre'],
                ['apellidos', 'Apellidos'],
                ['telefono', 'Teléfono'],
                ['email', 'Correo electrónico']
              ].map(([campo, etiqueta]) => (
                <div
                  className="campo-mi-solicitud"
                  key={campo}
                >
                  <label htmlFor={campo}>
                    {etiqueta}
                  </label>

                  <input
                    id={campo}
                    type={
                      campo === 'email'
                        ? 'email'
                        : campo === 'telefono'
                          ? 'tel'
                          : 'text'
                    }
                    value={solicitud[campo] || ''}
                    disabled={!puedeModificar || cargando}
                    onChange={e =>
                      actualizarCampo(campo, e.target.value)
                    }
                  />
                </div>
              ))}
            </div>

            {/* Viviendas seleccionadas */}
            <h3>Viviendas por orden de preferencia</h3>

            <ol className="lista-viviendas-mi-solicitud">
              {(solicitud.viviendas || []).map(
                (viviendaId, indice) => (
                  <li key={viviendaId}>
                    <strong>{indice + 1}.</strong>{' '}
                    Vivienda {viviendaId}
                  </li>
                )
              )}
            </ol>

            {/* Botones */}
            <div className="acciones-mi-solicitud">
              <button
                type="button"
                className="boton-mi-solicitud boton-peligro-mi-solicitud"
                onClick={retirarSolicitud}
                disabled={cargando}
              >
                Retirar solicitud
              </button>

              {puedeModificar && (
                <button
                  type="button"
                  className="boton-mi-solicitud"
                  onClick={guardarCambios}
                  disabled={cargando}
                >
                  Guardar cambios
                </button>
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
