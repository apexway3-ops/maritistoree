
export type Language = 'TH' | 'EN';

export interface Product {
  id: string;
  name_th: string;
  name_en: string;
  price: number;
  image: string;
  description_th: string;
  description_en: string;
}

export interface TranslationSet {
  nav_home: string;
  nav_shop: string;
  nav_catalog: string;
  nav_campaign: string;
  nav_contact: string;
  hero_title: string;
  hero_subtitle: string;
  brand_story_title: string;
  brand_story_content: string;
  featured_products: string;
  view_all: string;
  contact_us: string;
  contact_form_name: string;
  contact_form_email: string;
  contact_form_message: string;
  contact_form_submit: string;
}
