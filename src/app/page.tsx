import React from 'react';
import OfficialMaterialsSection from './components/OfficialMaterialsSection';
import EduXiLanding from './components/EduXiLanding';
import ScoreImprovementSection from './components/ScoreImprovementSection';
import PricingPlansSection from './components/PricingPlansSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import InstructorCarousel from './components/InstructorCarousel';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
export default function Page() {
  return (
    <div>

<EduXiLanding />
<ScoreImprovementSection/>
  <OfficialMaterialsSection/>
  <PricingPlansSection/>
  <InstructorCarousel/>
  <Testimonials/>
  < CTASection/>
  <FAQSection/>
  <Footer/>
    </div>
  );
}
