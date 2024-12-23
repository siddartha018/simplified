
import Home from "./pages/home/sections/Home";
import PartnersPage from "./pages/home/sections/partnerspage";
import TrustPage from "./pages/home/sections/trustPage";
import CaseStudies from "./pages/home/sections/caseStudies";
import Testimonials from "./pages/home/sections/testimonials";
import FAQ from "./pages/home/sections/faq";
import Counters from "./pages/home/sections/counters";
import Footer from "./pages/home/sections/footer";
import College from "./pages/home/sections/college"
import Partner from "./pages/home/sections/partners"
import  ValuesSection from "./pages/home/sections/aboutus"
import Stats from "./pages/home/sections/stats"

export default function Home1() {
  return (
   <div className="w-full max-w-[2000px] mx-auto">
    <Home/>
    <Counters/>
    <College/>
    <PartnersPage/>
    <Partner/>
    <TrustPage/>
    <Stats/>
    <ValuesSection/>
    {/* <CaseStudies/> */}
    <Testimonials/>
    <FAQ/>
    <Footer/>
   </div>

  );
}
