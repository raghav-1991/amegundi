import { site } from "@/data/site";

/** Floating WhatsApp button (amegundi.com has one on every page), with a pulse ring. */
export default function WhatsAppButton() {
  return (
    <a className="amg-whatsapp" href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <i className="fa-brands fa-whatsapp" />
    </a>
  );
}
