export interface GeneralSettings {
  siteTitle: string;
  siteDescription: string;
  companyEmail: string;
  whatsappNumber: string;
  whatsappLink: string;
  brandColors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  socialMedia: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface HeroSettings {
  headline: string;
  subheadline?: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage?: string;
}

export interface AboutSettings {
  title: string;
  story: string;
  mission: string;
  values: string[];
}

export interface WhyChooseUsReason {
  title: string;
  description: string;
  icon: string;
}

export interface WhyChooseUsSettings {
  title: string;
  reasons: WhyChooseUsReason[];
}

export interface ContactSettings {
  title: string;
  description: string;
  mapEmbedUrl: string;
  address: string;
  phone: string;
}

export interface FooterLink {
  text: string;
  url: string;
}

export interface FooterSettings {
  copyright: string;
  links: FooterLink[];
}

export interface Product {
  title: string;
  image: string;
  description: string;
  fullDescription?: string;
  price?: string;
  features?: string[];
  published: boolean;
  featured: boolean;
  order: number;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
  photo?: string;
  published: boolean;
  order: number;
}

export interface FAQ {
  question: string;
  answer: string;
  category?: string;
  published: boolean;
  order: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}
