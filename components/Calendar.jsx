'use client';

import { useState } from 'react';

const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];

function toKey(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

// Rejilla de mes hecha a mano, sin librería de calendario.
// Clic en la fecha de llegada, luego en la de salida. Las noches ocupadas
// (de la sincronización con Airbnb/Vrbo más las reservas directas) no se
// pueden escoger.
//
// pricing es opcional: viene de /api/availability y trae el precio de cada
// noche. Si no llega (por ejemplo si la tarea diaria falló), el calendario
// funciona igual, nada más sin mostrar precios.
export default function Calendar({ blockedDates, range, onRangeChange, pricing = {}, maxDate = null }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const blockedSet = new Set(blockedDates);

  // Fuera de ventana = pasado, o más allá del límite de reserva anticipada.
  // maxDate viene como 'YYYY-MM-DD'; las OTAs abren 12 meses y el sitio
  // directo hace lo mismo, para no vender fechas cuyo precio PriceLabs
  // todavía calcula con muy poca información.
  function isPast(y, m, d) {
    const key = toKey(y, m, d);
    const date = new Date(y, m, d);
    const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (date < t) return true;
    if (maxDate && key > maxDate) return true;
    return false;
  }

  // Un día ocupado no se puede escoger como llegada, pero SÍ como salida:
  // si otro huésped llega el 3, este puede salir el 3 (la noche del 3 es
  // del otro, no de este). Por eso, cuando ya hay llegada y falta la salida,
  // el primer día ocupado después de la llegada queda disponible solo
  // para salir.
  const choosingCheckout = Boolean(range.start && !range.end);
  let checkoutOnlyKey = null;
  if (choosingCheckout) {
    const cursor = new Date(range.start + 'T00:00:00Z');
    for (let i = 0; i < 400; i++) {
      cursor.setUTCDate(cursor.getUTCDate() + 1);
      const k = cursor.toISOString().slice(0, 10);
      if (maxDate && k > maxDate) break;
      if (blockedSet.has(k)) { checkoutOnlyKey = k; break; }
    }
  }

  function handleClick(y, m, d) {
    const key = toKey(y, m, d);
    if (isPast(y, m, d)) return;
    const isCheckoutOnly = key === checkoutOnlyKey;
    if (blockedSet.has(key) && !isCheckoutOnly) return;

    if (!range.start || (range.start && range.end)) {
      onRangeChange({ start: key, end: null });
    } else {
      if (key > range.start) {
        // Rechaza si alguna noche intermedia está ocupada. La fecha de
        // salida no cuenta como noche, por eso el ciclo para antes de ella.
        const cursor = new Date(range.start + 'T00:00:00Z');
        const end = new Date(key + 'T00:00:00Z');
        let blocked = false;
        while (cursor < end) {
          if (blockedSet.has(cursor.toISOString().slice(0, 10))) blocked = true;
          cursor.setUTCDate(cursor.getUTCDate() + 1);
        }
        if (blocked) {
          onRangeChange({ start: key, end: null });
        } else {
          onRangeChange({ start: range.start, end: key });
        }
      } else if (!blockedSet.has(key)) {
        onRangeChange({ start: key, end: null });
      }
    }
  }

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  function prevMonth() {
    if (viewMonth === 0) { setViewYear(viewYear - 1); setViewMonth(11); }
    else setViewMonth(viewMonth - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewYear(viewYear + 1); setViewMonth(0); }
    else setViewMonth(viewMonth + 1);
  }

  return (
    <div className="calendar">
      <style>{`
        /* El estilo global acomoda el contenido de la celda en fila, así que
           el precio salía pegado al número. Aquí forzamos columna: número
           arriba, precio abajo. */
        .cal-grid .cal-day {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          line-height: 1.1;
        }
        .cal-day-price {
          display: block;
          width: 100%;
          text-align: center;
          font-size: 9.5px;
          line-height: 1.1;
          margin-top: 2px;
          color: #9a9a9a;
          font-variant-numeric: tabular-nums;
        }
        .cal-day.selected .cal-day-price,
        .cal-day.in-range .cal-day-price { color: inherit; opacity: .85; }
        .cal-day.blocked .cal-day-price { visibility: hidden; }
      `}</style>
      <div className="cal-header">
        <button type="button" className="cal-nav-btn" onClick={prevMonth}>&larr;</button>
        <span>{MONTH_NAMES[viewMonth]} {viewYear}</span>
        <button type="button" className="cal-nav-btn" onClick={nextMonth}>&rarr;</button>
      </div>
      <div className="cal-grid">
        {['S','M','T','W','T','F','S'].map((d, i) => <div key={i} style={{ fontWeight: 600, textAlign: 'center' }}>{d}</div>)}
        {cells.map((d, i) => {
          if (!d) return <div key={i} className="cal-day empty" />;
          const key = toKey(viewYear, viewMonth, d);
          const isCheckoutOnly = key === checkoutOnlyKey;
          const blocked = (blockedSet.has(key) && !isCheckoutOnly) || isPast(viewYear, viewMonth, d);
          const isSelected = key === range.start || key === range.end;
          const inRange = range.start && range.end && key > range.start && key < range.end;
          const night = pricing[key];
          return (
            <div
              key={i}
              className={`cal-day ${blocked ? 'blocked' : ''} ${isSelected ? 'selected' : ''} ${inRange ? 'in-range' : ''}`}
              onClick={() => handleClick(viewYear, viewMonth, d)}
            >
              {d}
              {isCheckoutOnly && <span className="cal-day-price">out</span>}
              {night && !blocked && !isCheckoutOnly && (
                <span className="cal-day-price">${Math.round(night.price)}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
