import {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import Rooms from './Rooms.jsx';
import MyBookings from './MyBookings.jsx';
import './styles.css';

const pages = [
  ['#/dat-phong', 'Đặt phòng'],
  ['#/phong-hop', 'Phòng họp'],
  ['#/lich-cua-toi', 'Lịch của tôi'],
];

function App() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const onChange = () => setHash(location.hash);
    addEventListener('hashchange', onChange);
    return () => removeEventListener('hashchange', onChange);
  }, []);

  const [path, query = ''] = hash.split('?');
  const current = pages.some(([href]) => href === path) ? path : '#/dat-phong';
  const roomId = new URLSearchParams(query).get('phong');

  return (
    <>
      <header>
        <strong className="brand">Đặt phòng họp</strong>
        <nav>
          {pages.map(([href, label]) => (
            <a key={href} href={href} className={href === current ? 'active' : undefined}
              aria-current={href === current ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
      </header>
      <main>
        {current === '#/phong-hop' ? <Rooms />
          : current === '#/lich-cua-toi' ? <MyBookings />
          : <><h1>Đặt phòng</h1><BookingForm key={roomId} roomId={roomId} /></>}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
