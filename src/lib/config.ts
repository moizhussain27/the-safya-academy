/**
 * THE SAFYA ACADEMY — SITE CONFIGURATION
 * ------------------------------------------------------------------
 * Verified contact details for The Safya Academy. Anything left empty ("")
 * is automatically hidden on the website — nothing is ever made up.
 *
 * whatsappNumber: international format, digits only, no "+" or spaces.
 */
export const SAFYA_CONFIG = {
  whatsappNumber: "923106534721",
  whatsappDisplay: "+92 310 6534721",
  easypaisa: {
    title: "MOIZ HUSSAIN",
    accountNumber: "+92 310 6534721",
  },
  cloudinary: {
    cloudName: "wvlcxg6w",
    uploadPreset: "moiz hussain",
  },
  email: "thesafyaacademy@gmail.com",

  // Social links — only add accounts that really exist.
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61568079719387",
    instagram: "https://www.instagram.com/thesafyaacademy/",
    youtube: "",
    tiktok: "",
  } as Record<string, string>,
};

export const WA_NUMBER = String(SAFYA_CONFIG.whatsappNumber || "").replace(/\D/g, "");

export function waLink(message: string): string {
  return WA_NUMBER ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}` : "/contact";
}

/** Books the free Scratch demo class: opens WhatsApp with the message ready to send. */
export const DEMO_LINK = waLink("Hello The Safya Academy! I want to book the free Scratch demo class (8:00 to 9:00 PM) for my child.");
