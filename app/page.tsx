import Hero from "../components/Hero";
import AboutUs from "../components/AboutUs";
import Services from "../components/Services";
import Pricing from "../components/Pricing";
import Reviews from "../components/Reviews";
import BookingForm from "../components/BookingForm";
import Gallery from "../components/Gallery";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutUs />
      <Services />
      <Pricing />
      <Reviews />
      <BookingForm />
      <Gallery />
    </main>
  );
}
