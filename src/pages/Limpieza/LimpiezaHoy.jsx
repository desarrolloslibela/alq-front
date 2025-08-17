import { useEffect, useState } from 'react'
import { api } from '../../services/api'

export default function LimpiezaHoy() {
  const [data, setData] = useState(null)

  useEffect(() => {
    api.get('/api/reservas/limpieza/hoy').then(r => setData(r.data))
  }, [])

  if (!data) return <p>Cargando...</p>

  return (
    <div>
      <h2>Limpieza Hoy ({data.fecha})</h2>
      <ul className="list-group">
        {data.eventos?.map((e, i) => (
          <li key={i} className="list-group-item">
            {e.evento} - {e.propiedad} ({e.cliente}) {e.realizada ? '✅' : '⏳'}
          </li>
        ))}
      </ul>
    </div>
  )
}
