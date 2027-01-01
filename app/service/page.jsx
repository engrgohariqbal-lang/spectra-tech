import { JsonLd } from "@/components/layoutComponents/json-ld";
import { servicesData } from "@/lib/structured-data";
import ServiceClient from "./ServiceClient";

export const metadata = {
  title: "Spectrometer Service, Calibration & AMC in Pakistan",
  description: "Installation, training, parts, and maintenance services for your analytical instruments.",
};

export default function ServicePage() {
  return (
    <>
      <JsonLd data={servicesData} />
      <ServiceClient />
    </>
  );
}
