import Image from "next/image";
import Header from "@/components/layout/Header";
import HeroBanner from "@/components/sections/HeroBanner";
import HomeServices from "@/components/sections/HomeServices";
import DailyDeals from "@/components/sections/DailyDeals";
import LiveStreamClasses from "@/components/sections/LiveStreamClasses";
import NearbyCities from "@/components/sections/NearbyCities";
import HomeCta from "@/components/sections/HomeCta";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <HeroBanner />
      <main className={'px-20 bg-white text-black space-y-10 pb-10'}>
        <HomeServices />
        <DailyDeals />
        <LiveStreamClasses />
        <NearbyCities />
        <HomeCta />
      </main>
      <Footer />
    </>
  );
}
