import { useEffect, useState } from 'react'
import { api } from '../../services/api'

export default function PorCliente() {
  const [rows, setRows] = useState([])

  useEffect(() => {
    api.get('/api/finanzas/resumen-por-cliente').then(r => setRows(r.data))
  }, [])

  return (
    <div>
      <h2>Resumen por Cliente</h2>
      <ul>
        {rows.map((x,i)=>(<li key={i}>{x.cliente} - Devengado: {x.devengado}, Cobrado: {x.cobrado}, Pendiente: {x.pendiente}</li>))}
      </ul>
    </div>
  )
}
