import type {
  GeneralSettings,
  HeroSettings,
  AboutSettings,
  WhyChooseUsSettings,
  ContactSettings,
  FooterSettings,
  Product,
  Testimonial,
  FAQ,
} from '../types/content';

export async function loadGeneralSettings(): Promise<GeneralSettings> {
  const module = await import('../content/settings/general.json');
  return module.default;
}

export async function loadHeroSettings(): Promise<HeroSettings> {
  const module = await import('../content/settings/hero.json');
  return module.default;
}

export async function loadAboutSettings(): Promise<AboutSettings> {
  const module = await import('../content/settings/about.json');
  return module.default;
}

export async function loadWhyChooseUsSettings(): Promise<WhyChooseUsSettings> {
  const module = await import('../content/settings/why-choose-us.json');
  return module.default;
}

export async function loadContactSettings(): Promise<ContactSettings> {
  const module = await import('../content/settings/contact.json');
  return module.default;
}

export async function loadFooterSettings(): Promise<FooterSettings> {
  const module = await import('../content/settings/footer.json');
  return module.default;
}

export async function loadProducts(): Promise<Product[]> {
  const productModules = import.meta.glob('../content/products/*.json');
  const products: Product[] = [];

  for (const path in productModules) {
    const module = (await productModules[path]()) as { default: Product };
    if (module.default.published) {
      products.push(module.default);
    }
  }

  return products.sort((a, b) => a.order - b.order);
}

export async function loadTestimonials(): Promise<Testimonial[]> {
  const testimonialModules = import.meta.glob('../content/testimonials/*.json');
  const testimonials: Testimonial[] = [];

  for (const path in testimonialModules) {
    const module = (await testimonialModules[path]()) as { default: Testimonial };
    if (module.default.published) {
      testimonials.push(module.default);
    }
  }

  return testimonials.sort((a, b) => a.order - b.order);
}

export async function loadFAQs(): Promise<FAQ[]> {
  const faqModules = import.meta.glob('../content/faqs/*.json');
  const faqs: FAQ[] = [];

  for (const path in faqModules) {
    const module = (await faqModules[path]()) as { default: FAQ };
    if (module.default.published) {
      faqs.push(module.default);
    }
  }

  return faqs.sort((a, b) => a.order - b.order);
}
