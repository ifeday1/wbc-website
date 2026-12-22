import type { Metadata } from 'next';
import HomeClient from './HomeClient';
import { calendar, FESTIVE_FLYER } from './events/calendar';

export const metadata: Metadata = {
  title: 'Winners Baptist Church, Gbagada - Home',
  description:
    'Winners Baptist Church, Gbagada - Join us Sundays at 8:00 AM at Miracle Square. A bible believing church committed to raising a godly generation.',
};

// The services listed on the festive season flyer
const christmasServices = calendar
  .flatMap((month) => month.events)
  .filter((event) => event.image === FESTIVE_FLYER);

export default function Home() {
  return <HomeClient christmasServices={christmasServices} />;
}
