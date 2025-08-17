import { useEffect, useState } from 'react'
import { api } from '../../services/api'

export default function ResumenMensual() {
  const [rows, setRows] = useState([])

  useEffect(() => {
    api.get('/api/finanzas/resumen-mensual').then(r => setRows(r.data))
  }, [])

  return (
    <div>
      <h2>Resumen Mensual</h2>
      <table className="table">
        <thead><tr><th>Año</th><th>Mes</th><th>Devengado</th><th>Cobrado</th><th>Pendiente</th></tr></thead>
        <tbody>
          {rows.map((x,i)=>(
            <tr key={i}>
              <td>{x.mes?.year}</td>
              <td>{x.mes?.month}</td>
              <td>{x.devengado}</td>
              <td>{x.cobrado}</td>
              <td>{x.pendiente}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
