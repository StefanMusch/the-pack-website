export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
  href?: string;
}

export interface Testimonial {
  name: string;
  location: string;
  avatar: string;
  quote: string;
  travelStyle: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  funFact: string;
  image: string;
}

export interface JobPosting {
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  name: string;
  items: FaqItem[];
}
