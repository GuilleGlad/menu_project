export interface Restaurant {
  id: string;
  name?: string;
  slug?: string;
  city?: string;
  logo_url?: string;
  cover_image_url: string;
  description?: string;
  currency_code?: string;
  timezone?: string;
  locale_default?: string;
  contact_email?: string;
  contact_phone?: string;
  address_line1?: string;
  address_line2?: string;
  region?: string;
  postal_code?: string;
  country_code?: string;
  is_active: string;
}