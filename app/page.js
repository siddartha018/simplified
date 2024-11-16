
import Home from "./pages/home/sections/Home";
import PartnersPage from "./pages/home/sections/partnerspage";
import TrustPage from "./pages/home/sections/trustPage";
import CaseStudies from "./pages/home/sections/caseStudies";
import Testimonials from "./pages/home/sections/testimonials";
import FAQ from "./pages/home/sections/faq";
import Counters from "./pages/home/sections/counters";
import Footer from "./pages/home/sections/footer";
export default function Home1() {
  return (
   <div>
    <Home/>
    <Counters/>
    <PartnersPage/>
    <TrustPage/>
    <CaseStudies/>
    <Testimonials/>
    <FAQ/>
    <Footer/>
   </div>

  );
}
