import HeroSection from './component/HeroSection';
import ToolsGrid from './component/ToolsGrid';
import StatsSection from './component/StatsSection';
import FeaturesSection from './component/FeaturesSection';
import TestimonialsSection from './component/TestimonialsSection';
import CTASection from './component/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ToolsGrid />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}