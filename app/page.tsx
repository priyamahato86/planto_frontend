'use client';

import Header from '@/components/layout/Header';
import Hero from '@/components/home/Hero';
import TrendyPlants from '@/components/home/TrendyPlants';
import TopSelling from '@/components/home/TopSelling';
import CustomerReviews from '@/components/home/CustomerReviews';
import BestO2 from '@/components/home/BestO2';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1a2e1a]">
      <Header />

      <main className="bg-[#0D180D]">
        <Hero />
        <TrendyPlants />
        <TopSelling />
        <CustomerReviews />
        <BestO2 />
      </main>

      <Footer />
    </div>
  );
}
