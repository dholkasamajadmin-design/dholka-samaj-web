import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Clock } from 'lucide-react';

export default function CountdownTimer({ targetDate = "2026-12-27T16:00:00+05:30" }) {
  const { t } = useLanguage();

  const calculateTimeLeft = () => {
    const target = new Date(targetDate).getTime();
    const now = new Date().getTime();
    const difference = target - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isPast: false
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timeUnits = [
    { label: t.countdownDays, value: timeLeft.days },
    { label: t.countdownHours, value: timeLeft.hours },
    { label: t.countdownMinutes, value: timeLeft.minutes },
    { label: t.countdownSeconds, value: timeLeft.seconds },
  ];

  return (
    <div className="w-full">
      <div className="flex items-center justify-center gap-2 mb-3 text-amber-300 text-xs sm:text-sm font-semibold uppercase tracking-widest">
        <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
        <span>Countdown to Mahotsav / ઉત્સવ કાઉન્ટડાઉન</span>
      </div>

      <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-lg mx-auto">
        {timeUnits.map((unit, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-gradient-to-b from-emerald-900/90 to-emerald-950/95 backdrop-blur-md border border-amber-400/50 rounded-xl sm:rounded-2xl p-2.5 sm:p-4 shadow-xl relative overflow-hidden group hover:border-amber-400 transition-all"
          >
            {/* Subtle top gold reflection */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-amber-300 to-transparent"></div>
            
            <span className="font-mono text-2xl sm:text-4xl font-extrabold text-amber-300 tracking-tight leading-none drop-shadow-md">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="text-[10px] sm:text-xs font-bold text-amber-100/90 uppercase mt-1 sm:mt-1.5 tracking-wider font-gujarati">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
