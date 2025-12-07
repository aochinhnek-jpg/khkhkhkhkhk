import { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const ChristmasCountdown = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const currentYear = now.getFullYear();
      let christmas = new Date(currentYear, 11, 25);
      
      // If Christmas has passed this year, calculate for next year
      if (now > christmas) {
        christmas = new Date(currentYear + 1, 11, 25);
      }

      const difference = christmas.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeBlock = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-2xl bg-card border border-border flex items-center justify-center animate-pulse-glow">
          <span className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-christmas-gold">
            {value.toString().padStart(2, '0')}
          </span>
        </div>
        <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-christmas-red animate-bounce-subtle" />
      </div>
      <span className="mt-3 text-sm sm:text-base text-muted-foreground font-medium uppercase tracking-wider">
        {label}
      </span>
    </div>
  );

  return (
    <div className="text-center py-12">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-2 shimmer-text">
        🎄 Đếm Ngược Giáng Sinh 🎄
      </h2>
      <p className="text-muted-foreground mb-8 text-lg">Còn bao lâu nữa đến ngày lễ Giáng Sinh?</p>
      
      <div className="flex justify-center items-center gap-3 sm:gap-4 md:gap-6 flex-wrap">
        <TimeBlock value={timeLeft.days} label="Ngày" />
        <span className="text-3xl text-christmas-gold font-bold animate-bounce-subtle hidden sm:block">:</span>
        <TimeBlock value={timeLeft.hours} label="Giờ" />
        <span className="text-3xl text-christmas-gold font-bold animate-bounce-subtle hidden sm:block">:</span>
        <TimeBlock value={timeLeft.minutes} label="Phút" />
        <span className="text-3xl text-christmas-gold font-bold animate-bounce-subtle hidden sm:block">:</span>
        <TimeBlock value={timeLeft.seconds} label="Giây" />
      </div>

      <div className="mt-8 flex justify-center gap-4 text-4xl animate-float">
        <span>🎅</span>
        <span>🎁</span>
        <span>⛄</span>
        <span>🔔</span>
        <span>🎄</span>
      </div>
    </div>
  );
};

export default ChristmasCountdown;
