
import { API_URL } from './config'
import { supabase } from '../src/lib/supabase'

export async function guardarSolicitud(solicitud) {
  const respuesta = await fetch(`${API_URL}/solicitudes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(solicitud)
  })

  if (!respuesta.ok) {
    throw new Error('No se pudo guardar la solicitud')
  }

  return await respuesta.json()
}
export async function obtenerVivienda(id) {
  const { data, error } = await supabase
    .from('viviendas')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    throw new Error(error.message)
  }

  return data
}
export async function obtenerConvocatorias() {
  const { data, error } = await supabase
    .from('convocatorias')
    .select('*')
    .order('id')

  if (error) {
    throw new Error(error.message)
  }

  return data
}

export async function obtenerViviendas() {
  const viviendas = []
  let inicio = 0

  while (true) {
    const { data, error } = await supabase
      .from('viviendas')
      .select('*')
      .order('id')
      .range(inicio, inicio + 499)

    if (error) {
      throw new Error(error.message)
    }

    viviendas.push(...data)

    if (data.length < 500) {
      break
    }

    inicio += 500
  }

  return viviendas
}

export async function obtenerSolicitud(id) {
  const respuesta = await fetch(`${API_URL}/solicitudes/${id}`)

  if (!respuesta.ok) {
    throw new Error('No se pudo obtener la solicitud')
  }

  return await respuesta.json()
}

export async function modificarSolicitud(id, datos) {
  const respuesta = await fetch(`${API_URL}/solicitudes/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(datos)
  })

  if (!respuesta.ok) {
    throw new Error('No se pudo modificar la solicitud')
  }

  return await respuesta.json()
}

export async function eliminarSolicitud(id) {
  const respuesta = await fetch(`${API_URL}/solicitudes/${id}`, {
    method: 'DELETE'
  })

  if (!respuesta.ok) {
    throw new Error('No se pudo eliminar la solicitud')
  }

  return true
}

export async function obtenerViviendasConSenal(signal) {
  const viviendas = []
  let inicio = 0

  while (true) {
    const { data, error } = await supabase
      .from('viviendas')
      .select('*')
      .order('id')
      .range(inicio, inicio + 499)
      .abortSignal(signal)

    if (error) {
      throw new Error(error.message)
    }

    viviendas.push(...data)

    if (data.length < 500) {
      break
    }

    inicio += 500
  }

  return viviendas
}

