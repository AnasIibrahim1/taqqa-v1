/* eslint-disable react-hooks/rules-of-hooks */
"use client"
import React, { useEffect, useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";

interface TimerProps {
  days: number;
}

function getTimeLeft(targetDate: Date) {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

const Timer: React.FC<TimerProps> = ({ days }) => {
  const { t } = useTranslation();

  const [timeLeft, setTimeLeft] = useState(() => {
    const target = new Date();
    target.setDate(target.getDate() + days);
    return getTimeLeft(target);
  });

  useEffect(() => {
    const target = new Date();
    target.setDate(target.getDate() + days);
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(target));
    }, 1000);
    return () => clearInterval(interval);
  }, [days]);

  return (
    <div className="flex gap-2 text-center items-end">
      <div>
      <div className="text-xs font-semibold">{t("home.day")}</div>
        <div className="text-2xl font-bold">{timeLeft.days}</div>
      </div>
      <span className="text-2xl font-bold mb-0.5 text-[#DB4444]">:</span>
      <div>
        <div className="text-xs font-semibold">{t("home.hours")}</div>
        <div className="text-2xl font-bold">{timeLeft.hours}</div>
      </div>
      <span className="text-2xl font-bold mb-0.5 text-[#DB4444]">:</span>
      <div>
      <div className="text-xs font-semibold">{t("home.minutes")}</div>
        <div className="text-2xl font-bold">{timeLeft.minutes}</div>
      </div>
      <span className="text-2xl font-bold mb-0.5 text-[#DB4444]">:</span>
      <div>
      <div className="text-xs font-semibold">{t("home.seconds")}</div>
        <div className="text-2xl font-bold">{timeLeft.seconds}</div>
      </div>
    </div>
  );
};

export default Timer;
