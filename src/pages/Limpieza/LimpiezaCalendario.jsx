import { useEffect, useState } from 'react'
import { api } from '../../services/api'
import FullCalendarView from '../../components/Calendar/FullCalendarView'

export default function LimpiezaCalendario() {
  const [eventos, setEventos] = useState([])

  useEffect(() => {
    api.get('/api/reservas/limpieza/calendario?desde=2025-01-01&hasta=2025-12-31')
      .then(res => {
        const ev = res.data.map(r => ({
          title: r.eventos.map(ev => ev.propiedad + ' ' + ev.evento).join(','),
          start: r.fecha,
          end: r.fecha
        }))
        setEventos(ev)
      })
  }, [])

  return (
    <div>
      <h2>Calendario de Limpieza</h2>
      <FullCalendarView events={eventos} />
    </div>
  )
}
