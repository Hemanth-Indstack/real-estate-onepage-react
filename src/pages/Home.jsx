import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import CitySlider from "../components/CitySlider"
import Properties from "../components/Properties"
import Services from "../components/Services"
import Stats from "../components/Stats"
import ApartmentTypes from "../components/ApartmentTypes"
import TrustedAgents from "../components/TrustedAgents"
import LogoSlider from "../components/LogoSlider"
import Testimonials from "../components/Testimonials"
import Contact from "../components/ContactForm"
import Footer from "../components/Footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <CitySlider />
      <Properties />
      <Services />
      <Stats />
      <ApartmentTypes />
      <TrustedAgents />
      <LogoSlider />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}
