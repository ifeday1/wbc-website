'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Snow from './Snow';
import type { ChurchEvent } from '../events/calendar';

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });

// Christmas and New Year services from the church calendar. Each one drops off once its day has passed.
const ChristmasServices = ({ services }: { services: ChurchEvent[] }) => {
  const [today, setToday] = useState('');

  useEffect(() => {
    setToday(new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 10)); // Lagos date
  }, []);

  const upcoming = services.filter((service) => (service.end ?? service.start) >= today);
  if (upcoming.length === 0) return null;
  const flyer = upcoming[0].image;

  return (
    <section data-noreveal className="christmas-only px-3 pt-3 md:px-4 md:pt-4" aria-labelledby="christmas-heading">
      <div className="relative overflow-hidden rounded-4xl bg-brand-600 text-white">
        <Snow />
        <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-14 lg:p-14">
          <div className="lg:col-span-7">
            <h2 id="christmas-heading" className="text-4xl font-semibold leading-[1] tracking-[-0.045em] md:text-6xl">
              Join us this festive season
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">
              &ldquo;For unto you is born this day in the city of David a Saviour, which is Christ the Lord.&rdquo;
            </p>
            <p className="mt-2 text-sm font-medium text-gold-200">Luke 2:11</p>
            <ul className="mt-10 divide-y divide-white/20">
            {upcoming.map((service) => (
              <li key={service.title} className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="w-28 shrink-0 text-sm font-medium tabular-nums text-gold-200">{formatDate(service.start)}</span>
                <span className="flex-1 text-xl font-semibold tracking-tight">{service.title}</span>
                {service.time && <span className="text-sm text-white/85">{service.time}</span>}
              </li>
            ))}
            </ul>
          </div>
          {flyer && (
            <a
              href={flyer.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the festive season flyer full size"
              className="mx-auto block w-full max-w-md overflow-hidden rounded-3xl shadow-float transition-transform duration-300 hover:scale-[1.01] lg:col-span-5"
            >
              <Image src={flyer.src} alt={flyer.alt} width={1543} height={2000} sizes="(max-width: 1024px) 100vw, 448px" className="h-auto w-full" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default ChristmasServices;
