'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// Each message shows between "start" and "end" (both included), Colorado time.
// To change a text, a link or a date, edit only this list.
const MESSAGES = [
  {
    id: 'anniversary-2026',
    start: '2026-11-01',
    end: '2026-12-20',
    text: "We're celebrating our anniversary! See how The Lakeview A-Frame came to life.",
    linkText: 'Watch our story',
    href: '/about#our-story',
  },
  {
    id: 'holidays-2026',
    start: '2026-12-21',
    end: '2026-12-31',
    text: 'The Lakeview A-Frame wishes you happy holidays and a happy 2027!',
    linkText: 'Book Your Stay',
    href: '/#contact',
  },
  {
    id: 'new-year-2027',
    start: '2027-01-01',
    end: '2027-01-14',
    text: "We'd love to be part of your memories this New Year.",
    linkText: 'Book Your Stay',
    href: '/#contact',
  },
];

function todayInColorado() {
  // Returns the date as YYYY-MM-DD in Colorado time
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Denver',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export default function AnniversaryBanner() {
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const today = todayInColorado();
    const current = MESSAGES.find((m) => today >= m.start && today <= m.end);
    if (!current) return;

    let dismissed = false;
    try {
      dismissed = window.localStorage.getItem(`banner-closed-${current.id}`) === '1';
    } catch (e) {
      // If the browser blocks storage, the banner simply shows
    }
    if (!dismissed) setMessage(current);
  }, []);

  function close() {
    try {
      window.localStorage.setItem(`banner-closed-${message.id}`, '1');
    } catch (e) {
      // Ignore storage errors
    }
    setMessage(null);
  }

  if (!message) return null;

  return (
    <div className="site-banner" role="region" aria-label="Announcement">
      <style>{`
        .site-banner {
          position: relative; background: #2f4f3e; color: #fff;
          padding: 12px 48px 12px 16px; text-align: center;
          font-size: 15px; line-height: 1.45;
        }
        .site-banner a {
          color: #fff; font-weight: 600; text-decoration: underline;
          margin-left: 8px; white-space: nowrap;
        }
        .site-banner button {
          position: absolute; top: 50%; right: 10px; transform: translateY(-50%);
          background: transparent; border: 0; color: #fff; cursor: pointer;
          font-size: 22px; line-height: 1; padding: 6px 8px;
        }
        .site-banner button:hover { opacity: .8; }
        @media (max-width: 767px) {
          .site-banner { font-size: 14px; text-align: left; }
        }
      `}</style>

      <span>{message.text}</span>
      <Link href={message.href} onClick={close}>{message.linkText}</Link>
      <button type="button" onClick={close} aria-label="Close announcement">×</button>
    </div>
  );
}
