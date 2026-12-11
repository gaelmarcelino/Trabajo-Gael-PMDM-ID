
import { BrowserRouter, Routes, Route, Link } from 'react-router'
import './App.css'

import Inicio from './pages/Inicio.jsx'
import Buscador from './pages/Buscador.jsx'
import DetalleVivienda from './pages/DetalleVivienda.jsx'
import Pie from './components/Pie.jsx'
import Solicitud from './pages/Solicitud.jsx'
import MiSolicitud from './pages/MiSolicitud.jsx'
import { SolicitudProvider } from './context/SolicitudContext.jsx'
import Login from './pages/Login.jsx'
import Registro from './pages/Registro.jsx'
import RutaProtegida from './components/RutaProtegida.jsx'

function NoEncontrada() {
  return (
    <main style={{ padding: '48px 5%', color: '#17324d' }}>
      <h1>Página no encontrada</h1>
      <p>La dirección que buscas no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </main>
  )
}

function App() {
  return (
    <SolicitudProvider>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Inicio />} />

          <Route path="/viviendas" element={<Buscador />} />

          <Route path="/viviendas/:id" element={<DetalleVivienda />} />

          <Route
            path="/solicitud"
            element={
              <RutaProtegida>
                <Solicitud />
              </RutaProtegida>
            }
          />

          <Route
            path="/mi-solicitud"
            element={
              <RutaProtegida>
                <MiSolicitud />
              </RutaProtegida>
            }
          />

          <Route path="/login" element={<Login />} />

          <Route path="/registro" element={<Registro />} />

          <Route path="*" element={<NoEncontrada />} />

        </Routes>

        <Pie />
      </BrowserRouter>
    </SolicitudProvider>
  )
}

export default App
