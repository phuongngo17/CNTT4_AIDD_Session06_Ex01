import {useEffect, useState} from 'react';
import {api, formatDate} from './api.js';

const today = () => new Date().toLocaleDateString('sv'); // YYYY-MM-DD in local time

export default function Rooms() {
  const [date, setDate] = useState(today);
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setMessage('');
    Promise.all([api('/api/rooms'), api(`/api/bookings?date=${date}`)]).then(
      ([rooms, bookings]) => { setRooms(rooms); setBookings(bookings.filter((b) => b.status === 'booked')); },
      (error) => setMessage(error.message),
    );
  }, [date]);

  return (
    <>
      <h1>Phòng họp</h1>
      <label className="date-pick">
        Ngày: {formatDate(date)}
        {/* Native input stays hidden so the visible date is always dd/mm/yyyy regardless of browser locale. */}
        <input type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)}
          onClick={(e) => e.target.showPicker?.()} aria-label="Chọn ngày" />
      </label>
      {message && <p className="error">{message}</p>}
      <div className="cards">
        {rooms.map((room) => {
          const taken = bookings.filter((b) => b.room_id === room.id);
          return (
            <article className="card" key={room.id}>
              <h2>{room.name}</h2>
              <p>Sức chứa: {room.capacity} người</p>
              {taken.length === 0 ? <p>Còn trống cả ngày</p>
                : taken.map((b) => <p key={b.id}>{b.start_time}–{b.end_time} đã đặt</p>)}
              <a className="button" href={`#/dat-phong?phong=${room.id}`}>Đặt phòng này</a>
            </article>
          );
        })}
      </div>
    </>
  );
}
