import { useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import OverviewSection from '../components/home/OverviewSection';
// import ClientsSection from '../components/home/ClientsSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
// import TestimonialsSection from '../components/home/TestimonialsSection';
// import BlogPreviewSection from '../components/home/BlogPreviewSection';
import CtaSection from '../components/home/CtaSection';

const HomePage = () => {
  useEffect(() => {
    document.title = 'SFON Technologies | Future-Driven Tech Solutions';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <HeroSection />
      <OverviewSection />
      {/* <ClientsSection /> */}
      <WhyChooseUsSection />
      {/* <TestimonialsSection /> */}
      {/* <BlogPreviewSection /> */}
      <CtaSection />
    </>
  );
};

export default HomePage;