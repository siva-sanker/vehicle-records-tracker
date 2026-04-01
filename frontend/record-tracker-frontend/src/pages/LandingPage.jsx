import Header from "../components/Landing Page/Header";
import Footer from "../components/Landing Page/Footer";
import Intro from "../components/Landing Page/Sections/Intro";
import WhyUs from "../components/Landing Page/Sections/WhyUs";
import Features from "../components/Landing Page/Sections/Features";
import Reviews from "../components/Landing Page/Sections/Reviews";

function LandingPage() {
  return (
    <>
      <Header />
      <Intro />
      <WhyUs />
      <Features />
      <Reviews />
      <Footer />
    </>
  );
}

export default LandingPage;