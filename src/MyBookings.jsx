import {useEffect, useState} from 'react';
import {api, formatDate, USER} from './api.js';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');

  const load = () => api(`/api/bookings?owner=${USER}`).then(
    // Active bookings first, then cancelled; each group by date/time from the API.
    (list) => setBookings(list.sort((a, b) => (a.status === 'cancelled') - (b.status === 'cancelled'))),
    (error) => setMessage(error.message),
  );
  useEffect(() => { load(); }, []);

  const cancel = async (booking) => {
    if (!window.confirm(`Bạn có chắc muốn hủy lịch "${booking.title}"?`)) return;
    setMessage('');
    try {
      await api(`/api/bookings/${booking.id}/cancel`, {method: 'POST'});
      await load();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <>
      <h1>Lịch của tôi</h1>
      {message && <p className="error">{message}</p>}
      {bookings.length === 0 && !message && <p>Bạn chưa có lịch nào.</p>}
      <div className="cards">
        {bookings.map((b) => (
          <article className="card" key={b.id}>
            <h2>{b.title}</h2>
            <p>{b.room_name}</p>
            <p>{formatDate(b.date)} · {b.start_time}–{b.end_time}</p>
            {b.status === 'booked'
              ? <><span className="badge booked">Đã đặt</span><button className="secondary" onClick={() => cancel(b)}>Hủy lịch</button></>
              : <span className="badge cancelled">Đã hủy</span>}
          </article>
        ))}
      </div>
    </>
  );
}
