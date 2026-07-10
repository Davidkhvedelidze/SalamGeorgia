import { buildWhatsAppLink, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  className: string;
}

export function WhatsAppButton({
  message = DEFAULT_WHATSAPP_MESSAGE,
  label = "Chat on WhatsApp",
  className,
}: WhatsAppButtonProps) {
  return (
    <a
      className={className}
      href={buildWhatsAppLink(message)}
      rel="noopener noreferrer"
      target="_blank"
    >
      {label}
    </a>
  );
}
