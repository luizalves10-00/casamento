import { useEffect, useState } from 'react';
import { CONFIG } from '../config/invite';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(CONFIG.data.isoDateTime)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(CONFIG.data.isoDateTime));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!CONFIG.contagemRegressiva.ativo) {
    return null;
  }

  const items = [
    { label: 'Dias', value: timeLeft.days },
    { label: 'Horas', value: timeLeft.hours },
    { label: 'Min', value: timeLeft.minutes },
    { label: 'Seg', value: timeLeft.seconds },
  ];

  return (
    <div style={{ textAlign: 'center', marginTop: '8px' }}>
      <p
        style={{
          fontSize: '1.05rem',
          fontStyle: 'italic',
          color: 'var(--texto-suave)',
          marginBottom: '14px',
        }}
      >
        {CONFIG.contagemRegressiva.titulo}
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '10px',
          maxWidth: '340px',
          margin: '0 auto',
        }}
      >
        {items.map((item) => (
          <div
            key={item.label}
            style={{
              backgroundColor: 'var(--salvia)',
              color: '#FFFFFF',
              borderRadius: '10px',
              padding: '10px 6px',
              boxShadow: '0 4px 14px rgba(140, 155, 110, 0.22)',
            }}
          >
            <div
              style={{
                fontSize: '1.55rem',
                fontWeight: 600,
                lineHeight: 1.1,
              }}
            >
              {String(item.value).padStart(2, '0')}
            </div>
            <div
              style={{
                fontSize: '0.65rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                opacity: 0.9,
                marginTop: '2px',
              }}
            >
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
