import { Hero } from "@/components/sections/Hero";
import { Mission } from "@/components/sections/Mission";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { AcceptedInsurance } from "@/components/sections/AcceptedInsurance";

export default function Home() {
  return (
    <>
      <Hero />
      <Mission />
      <ServicesPreview />
      <Testimonials />
      <AcceptedInsurance />
    </>
  );
}



