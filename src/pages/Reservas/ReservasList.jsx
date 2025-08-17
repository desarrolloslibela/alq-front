import { useEffect, useState } from 'react'
import { api } from '../../services/api'

export default function ReservasList() {
  const [reservas, setReservas] = useState([])

  useEffect(() => {
    api.get('/api/reservas').then(r => setReservas(r.data))
  }, [])

  return (
    <div>
      <h2>Reservas</h2>
      <table className="table">
        <thead><tr><th>ID</th><th>Cliente</th><th>Propiedad</th><th>Entrada</th><th>Salida</th><th>Estado</th></tr></thead>
        <tbody>
          {reservas.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.cliente?.nombre}</td>
              <td>{r.propiedad?.nombre}</td>
              <td>{r.fechaEntrada}</td>
              <td>{r.fechaSalida}</td>
              <td>{r.estadoPago}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
