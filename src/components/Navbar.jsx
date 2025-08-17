import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Alquileres</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link className="nav-link" to="/reservas">Reservas</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/reservas/calendario">Calendario</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/limpieza/hoy">Limpieza Hoy</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/finanzas/mensual">Finanzas</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
