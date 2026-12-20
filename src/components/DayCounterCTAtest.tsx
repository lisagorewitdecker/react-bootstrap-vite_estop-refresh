import React, { useEffect, useState } from 'react';

interface DayCounterProps {
  startDateIso: string;
  label?: string;
  hoursPerDay?: number;
}

const millisecondsPerDay = 24 * 60 * 60 * 1000;

const calculateDays = (startDateIso: string, currentTime: number): number => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDateIso)) {
    return 0;
  }

  const [year, month, day] = startDateIso.split('-').map(Number);
  const startTimestamp = Date.UTC(year, month - 1, day);
  const startDate = new Date(startTimestamp);

  if (
    startDate.getUTCFullYear() !== year
    || startDate.getUTCMonth() !== month - 1
    || startDate.getUTCDate() !== day
  ) {
    return 0;
  }

  const today = new Date(currentTime);
  const todayTimestamp = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());

  return Math.max(0, Math.floor((todayTimestamp - startTimestamp) / millisecondsPerDay));
};

export const DayCounter: React.FC<DayCounterProps> = ({
  startDateIso,
  label,
  hoursPerDay = 6,
}) => {
  const [currentTime, setCurrentTime] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const days = calculateDays(startDateIso, currentTime);

  return (
    <div className="day-counter text-center my-4" aria-live="polite">
      {label && <h3>{label}</h3>}
      <p className="mb-1">
        {days.toLocaleString('en-US')} days
      </p>
      <p className="mb-0">
        {(days * hoursPerDay).toLocaleString('en-US')} hours
      </p>
    </div>
  );
};

export default DayCounter;
