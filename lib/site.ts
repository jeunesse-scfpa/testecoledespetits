import {
  BookOpen,
  CalendarDays,
  FileText,
  Gem,
  Gift,
  HeartHandshake,
  Mail,
  MapPin,
  Music,
  Palette,
  Phone,
  Puzzle,
  Sparkles,
  Sprout,
  UsersRound
} from "lucide-react";

export const site = {
  name: "L'École des Petits",
  tagline: "English-French bilingual preschool in Prince Albert",
  phone: "306-763-8353",
  email: "lecoledes.petits@gmail.com",
  address: "2051 15th Avenue East, Prince Albert, SK S6V 6T5",
  ages: "Ages 3-5"
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs & Fees", href: "/programs-fees" },
  { label: "Registration", href: "/registration" },
  { label: "Parent Information", href: "/parent-information" },
  { label: "Sponsors", href: "/sponsors-fundraising" },
  { label: "Diamonds & Pearls", href: "/diamonds-pearls" },
  { label: "Contact", href: "/contact" }
];

export const reasons = [
  {
    title: "French exposure",
    description:
      "Children hear and use French through songs, stories, routines, games, and everyday classroom moments.",
    icon: Sparkles
  },
  {
    title: "Play-based learning",
    description:
      "Curious, hands-on experiences help children build confidence, problem-solving skills, and independence.",
    icon: Puzzle
  },
  {
    title: "Creativity every day",
    description:
      "Art, music, movement, dramatic play, and sensory activities give children many ways to express themselves.",
    icon: Palette
  },
  {
    title: "Social development",
    description:
      "Small-group routines support friendship, kindness, emotional growth, and school readiness.",
    icon: UsersRound
  }
];

export const programs = [
  {
    title: "Half-day preschool",
    eyebrow: "Morning or afternoon options",
    description:
      "A gentle preschool rhythm for children building early independence, language, and peer relationships.",
    details: ["Play-based classroom time", "French songs and routines", "Creative centres", "Snack and social time"]
  },
  {
    title: "Full-day preschool",
    eyebrow: "Extended learning day",
    description:
      "A fuller day of language-rich play, creative exploration, rest-balanced routines, and community connection.",
    details: ["Broader project time", "Outdoor and movement play", "Lunch routines", "School-readiness support"]
  }
];

export const resources = [
  { title: "Family handbook", description: "Policies and everyday classroom expectations.", href: "/parent-information", icon: FileText },
  { title: "Preschool calendar", description: "Important dates, holidays, and events.", href: "/parent-information", icon: CalendarDays },
  { title: "Registration", description: "How to apply, prepare, and join the waitlist.", href: "/registration", icon: BookOpen },
  { title: "Contact the school", description: "Questions for the teacher or board.", href: "/contact", icon: Mail }
];

export const contactCards = [
  { label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\D/g, "")}`, icon: Phone },
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: "Address", value: site.address, href: "https://maps.google.com/?q=2051%2015th%20Avenue%20East%20Prince%20Albert%20SK", icon: MapPin }
];

export const sponsorTypes = [
  {
    title: "Community sponsors",
    description:
      "Local businesses and organizations help keep preschool experiences accessible, creative, and connected.",
    icon: HeartHandshake
  },
  {
    title: "Fundraising families",
    description:
      "Parent-led fundraising supports classroom resources, special events, and enrichment opportunities.",
    icon: Sprout
  },
  {
    title: "In-kind support",
    description:
      "Supplies, services, and volunteer time all make a meaningful difference for the preschool community.",
    icon: Sparkles
  }
];

export const eventHighlights = [
  {
    title: "An evening out",
    description:
      "A welcoming ladies night designed for connection, celebration, and time together in community.",
    icon: Gem
  },
  {
    title: "Local support",
    description:
      "Sponsor recognition, community partnerships, and fundraising moments help support the preschool.",
    icon: HeartHandshake
  },
  {
    title: "Prizes and features",
    description:
      "Placeholder for raffles, door prizes, entertainment, vendor features, or special event moments.",
    icon: Gift
  },
  {
    title: "Celebration",
    description:
      "A polished annual gathering that celebrates women while supporting bilingual early learning.",
    icon: Music
  }
];
