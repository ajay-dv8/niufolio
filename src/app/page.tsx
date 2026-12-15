import AboutSection from "@/components/about/about-section";
import BlogSection from "@/components/blog/blog-section";
import CaseSection from "@/components/cases/case-section";
import Faq from "@/components/faq";
import Footer from "@/components/footer/footer";
import Hero from "@/components/hero";
import Process from "@/components/process";
import ServiceSection from "@/components/services/service-section";
import Testimonial from "@/components/testimonials/testimonial";
import WhyUs from "@/components/why-us";

export default function Home() {
  return (
    <div className=" bg-gray-50">
     <Hero/>
     <AboutSection />
     <CaseSection />
     <ServiceSection />
     <Process />
     <WhyUs/>
     <Testimonial/>
     <Faq/>
     <BlogSection />
     {/* <Footer /> */}
    </div>
  );
}
