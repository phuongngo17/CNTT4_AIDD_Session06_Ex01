import {useEffect, useState} from 'react';
import {api, formatDate, USER} from './api.js';

// Native date/time inputs render in the browser's locale (12/17/2026, 09:00 AM); keep them invisible
// over a label we format ourselves so users always see dd/mm/yyyy and 24h. Values stay YYYY-MM-DD / HH:MM.
const Picker = ({label, type, value, onChange}) => (
  <label className="date-pick">
    {label}: {type === 'date' ? formatDate(value) : value}
    <input type={type} value={value} onChange={(e) => e.target.value && onChange(e)}
      onClick={(e) => e.target.showPicker?.()} aria-label={label} />
  </label>
);

const empty = {roomId: '1', owner: USER, title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({roomId}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({...empty, roomId: roomId || empty.roomId});
  const [message, setMessage] = useState('');

  useEffect(() => {
    api('/api/rooms').then(setRooms, (error) => setMessage(error.message));
  }, []);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    try {
      await api('/api/bookings', {method: 'POST', body: JSON.stringify(form)});
      setMessage('Đã đặt phòng');
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <label>Phòng <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label>Nội dung <input {...field('title')} /></label>
      <div><Picker label="Ngày" type="date" {...field('date')} /></div>
      <div><Picker label="Từ" type="time" {...field('startTime')} /></div>
      <div><Picker label="Đến" type="time" {...field('endTime')} /></div>
      <button>Đặt phòng</button>
      <p>{message}</p>
    </form>
  );
}
