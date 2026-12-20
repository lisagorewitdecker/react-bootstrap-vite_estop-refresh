import React, { useEffect, useRef, useState } from 'react';

interface DayCounterProps {
  startDateIso: string;
  label?: string;
  hoursPerDay?: number;
  hoursBaseline?: number;
  hoursBaselineDateIso?: string;
}

const millisecondsPerDay = 24 * 60 * 60 * 1000;
const millisecondsPerHour = 60 * 60 * 1000;

const parseLocalDate = (dateIso: string): Date | null => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) {
    return null;
  }

  const [year, month, day] = dateIso.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year
    || date.getMonth() !== month - 1
    || date.getDate() !== day
  ) {
    return null;
  }

  return date;
};

const calculateDays = (startDateIso: string, currentTime: number): number => {
  const startDate = parseLocalDate(startDateIso);
  if (!startDate) {
    return 0;
  }

  const today = new Date(currentTime);
  const todayTimestamp = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const startTimestamp = Date.UTC(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());

  return Math.max(0, Math.floor((todayTimestamp - startTimestamp) / millisecondsPerDay));
};

const calculateHours = (
  days: number,
  currentTime: number,
  hoursPerDay: number,
  hoursBaseline?: number,
  hoursBaselineDateIso?: string,
): number => {
  if (hoursBaseline === undefined || !hoursBaselineDateIso) {
    return days * hoursPerDay;
  }

  const baselineDate = parseLocalDate(hoursBaselineDateIso);
  if (!baselineDate) {
    return days * hoursPerDay;
  }

  const elapsedHours = Math.floor(
    (currentTime - baselineDate.getTime()) / millisecondsPerHour,
  );

  return hoursBaseline + Math.max(0, elapsedHours);
};

const useCountUp = (target: number, duration: number): number => {
  const [prefersReducedMotion] = useState(() => typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [value, setValue] = useState(() => prefersReducedMotion ? target : 0);
  const valueRef = useRef(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      valueRef.current = target;
      return;
    }

    const startValue = valueRef.current;
    const startTime = performance.now();
    let animationFrame = 0;

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;
      const nextValue = Math.round(startValue + (target - startValue) * easedProgress);
      valueRef.current = nextValue;
      setValue(nextValue);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [duration, prefersReducedMotion, target]);

  return prefersReducedMotion ? target : value;
};

export const DayCounter: React.FC<DayCounterProps> = ({
  startDateIso,
  label,
  hoursPerDay = 6,
  hoursBaseline,
  hoursBaselineDateIso,
}) => {
  const [currentTime, setCurrentTime] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const days = calculateDays(startDateIso, currentTime);
  const hours = calculateHours(days, currentTime, hoursPerDay, hoursBaseline, hoursBaselineDateIso);
  const animatedDays = useCountUp(days, 2000);
  const animatedHours = useCountUp(hours, 2000);

  return (
    <div className="day-counter text-center my-4">
      {label && <h3>{label}</h3>}
      <p className="mb-1" aria-hidden="true">
        {animatedDays.toLocaleString('en-US')} days
      </p>
      <p className="mb-0" aria-hidden="true">
        {animatedHours.toLocaleString('en-US')} hours
      </p>
      <span className="visually-hidden" aria-live="polite" aria-atomic="true">
        {days.toLocaleString('en-US')} days, {hours.toLocaleString('en-US')} hours
      </span>
    </div>
  );
};

export default DayCounter;
