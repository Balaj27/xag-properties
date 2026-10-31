import { ServicesShowcase } from "@/components/sections/services-showcase";
import { services } from "@/data/services";

export function Services() {
  return <ServicesShowcase services={services} />;
}
