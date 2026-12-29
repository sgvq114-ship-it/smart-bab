export const business = {
  name: "سمارت باب",
  location: "درعا - عتمان، سوريا",
  phones: ["0940956209", "0934382299"],
  whatsapp: "963940956209",
  hours: "من 10 صباحاً حتى 6 مساءً",
  facebook: "https://www.facebook.com/profile.php?id=61588614915647",
} as const;

export function whatsappLink(message = "مرحباً، أريد الاستفسار عن أبواب سمارت باب") {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}
