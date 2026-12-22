export const site = {
  name: "Chris Newns Ceramics",
  description: "Explore handcrafted ceramics, from utilitarian ware for everyday living to distinctive sculptural houses.",
  email: "", phone: "", studio: "", instagram: "", facebook: "",
  // Fill the fields above with verified information before publication.
};
export const navigation = [
  { href: "/", label: "Home" },
  { href: "/utilitarian-ware", label: "Utilitarian Ware" },
  { href: "/houses", label: "Houses" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://"+process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined);
