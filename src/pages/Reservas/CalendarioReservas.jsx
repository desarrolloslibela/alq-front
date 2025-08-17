import { useEffect, useState } from 'react'
import { api } from '../../services/api'
import FullCalendarView from '../../components/Calendar/FullCalendarView'

export default function CalendarioReservas() {
  const [eventos, setEventos] = useState([])

  useEffect(() => {
    api.get('/api/reservas/rango?desde=2025-01-01&hasta=2025-12-31')
      .then(res => {
        const ev = res.data.map(r => ({
          title: r.cliente?.nombre + ' - ' + r.propiedad?.nombre,
          start: r.fechaEntrada,
          end: r.fechaSalida
        }))
        setEventos(ev)
      })
  }, [])

  return (
    <div>
      <h2>Calendario de Reservas</h2>
      <FullCalendarView events={eventos} />
    </div>
  )
}
