import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'

export default function DateRangePicker({ startDate, endDate, setStartDate, setEndDate }) {
  return (
    <div className="d-flex gap-2">
      <DatePicker selected={startDate} onChange={date => setStartDate(date)} />
      <DatePicker selected={endDate} onChange={date => setEndDate(date)} />
    </div>
  )
}
