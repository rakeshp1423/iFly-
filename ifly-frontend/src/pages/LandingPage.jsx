import React from "react";
import Hero from "../components/landingpage/Hero";
import PopularFlights from "../components/landingpage/PopularFlights";
import SpecialOffer from "../components/landingpage/SpecialOffer";
import HowItWorks from "../components/landingpage/HowItWorks";
import WhyChooseUs from "../components/landingpage/WhyChooseUs";
import Reviews from "../components/landingpage/Reviews";
import Partners from "../components/landingpage/Partners";
import Membership from "../components/landingpage/Membership";
import Newsletter from "../components/landingpage/Newsletter";
import Footer from "../components/landingpage/Footer";
import Navbar from "../components/landingpage/Navbar";
const LandingPage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <PopularFlights />
      <SpecialOffer />
      {/* <HowItWorks /> */}
      <WhyChooseUs />
      <Reviews />
      <Partners />
      <Membership />
      <Newsletter />
      <Footer />
    </>
  );
};

export default LandingPage;
