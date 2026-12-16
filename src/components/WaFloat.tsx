import { WA_NUMBER, waLink } from "@/lib/config";

/** Floating WhatsApp button (hidden when no verified number is configured). */
export default function WaFloat({
  text = "Hello The Safya Academy! I have a question about your courses.",
}: {
  text?: string;
}) {
  if (!WA_NUMBER) return null;
  return (
    <a
      className="wa-float"
      id="waFloat"
      href={waLink(text)}
      target="_blank"
      rel="noopener"
      aria-label="Chat with The Safya Academy on WhatsApp"
    >
      <svg><use href="#i-whatsapp" /></svg>
    </a>
  );
}
