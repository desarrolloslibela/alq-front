import { useEffect, useState } from 'react'
import { api } from '../../services/api'

export default function PorPropiedad() {
  const [rows, setRows] = useState([])

  useEffect(() => {
    api.get('/api/finanzas/resumen-por-propiedad').then(r => setRows(r.data))
  }, [])

  return (
    <div>
      <h2>Resumen por Propiedad</h2>
      <ul>
        {rows.map((x,i)=>(<li key={i}>{x.propiedad} - Devengado: {x.devengado}, Cobrado: {x.cobrado}, Pendiente: {x.pendiente}</li>))}
      </ul>
    </div>
  )
}
