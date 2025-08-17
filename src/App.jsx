import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import ReservasList from './pages/Reservas/ReservasList'
import CalendarioReservas from './pages/Reservas/CalendarioReservas'
import LimpiezaHoy from './pages/Limpieza/LimpiezaHoy'
import LimpiezaCalendario from './pages/Limpieza/LimpiezaCalendario'
import ResumenMensual from './pages/Finanzas/ResumenMensual'
import PorPropiedad from './pages/Finanzas/PorPropiedad'
import PorCliente from './pages/Finanzas/PorCliente'
import ClientesABM from './pages/Clientes/ClientesABM'
import PropsABM from './pages/Propiedades/PropsABM'
import Login from './pages/Login'

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container py-3">
        <Routes>
          <Route path="/" element={<Navigate to="/reservas" replace />} />
          <Route path="/reservas" element={<ReservasList />} />
          <Route path="/reservas/calendario" element={<CalendarioReservas />} />
          <Route path="/limpieza/hoy" element={<LimpiezaHoy />} />
          <Route path="/limpieza/calendario" element={<LimpiezaCalendario />} />
          <Route path="/finanzas/mensual" element={<ResumenMensual />} />
          <Route path="/finanzas/propiedad" element={<PorPropiedad />} />
          <Route path="/finanzas/cliente" element={<PorCliente />} />
          <Route path="/clientes" element={<ClientesABM />} />
          <Route path="/propiedades" element={<PropsABM />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </>
  )
}
