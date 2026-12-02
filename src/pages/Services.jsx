import ServicesHero from "../components/ServicesHero/ServicesHero";
import ServiceDetails from "../components/ServiceDetails/ServiceDetails";
import Process from "../components/Process/Process";
import ServicesCTA from "../components/ServicesCTA/ServicesCTA";

export default function Services() {
  return (
    <>
      <ServicesHero />
      <ServiceDetails />
      <Process />
      <ServicesCTA />
    </>
  );
}