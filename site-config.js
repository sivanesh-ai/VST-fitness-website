/**
 * VST Fitness World - Shared Site Configuration
 * Centralized business details, phone numbers, social and maps links.
 */
const SITE_CONFIG = {
  name: "VST Fitness World",
  phone1: "7550155331",
  phone2: "9884608241",
  whatsapp: "919884608241",
  formattedPhone1: "+91 75501 55331",
  formattedPhone2: "+91 98846 08241",
  tel1: "tel:+917550155331",
  tel2: "tel:+919884608241",
  callNowTel: "tel:+919884608241",
  whatsappUrl: "https://wa.me/919884608241",
  address: "No. 1, Varadharajapuram Main Road, Varadharajapuram, Pallikaranai, Chennai, Tamil Nadu 600100",
  hours: "Monday to Saturday 6:00 AM to 10:00 PM, Sunday 6:00 AM to 10:00 AM",
  hoursDetail: {
    weekdays: "Monday to Saturday 6:00 AM to 10:00 PM",
    sunday: "Sunday 6:00 AM to 10:00 AM"
  },
  instagram: "https://www.instagram.com/vst_fitnesss",
  instagramHandle: "@vst_fitnesss",
  mapsLink: "https://maps.app.goo.gl/Jupk3wusti7hgVRz8"
};

// Expose globally
if (typeof window !== 'undefined') {
  window.SITE_CONFIG = SITE_CONFIG;
}
