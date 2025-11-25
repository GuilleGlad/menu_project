
export interface Menu {
  id: string;
  restaurant_id?: string | null;
  name?: string;
  description?: string | null;
  is_published?: boolean;
  valid_from?: string | null; // ISO date string
  valid_to?: string | null; // ISO date string
  sort_order?: number;
  created_at?: string; // ISO timestamp
  updated_at?: string; // ISO timestamp
  restaurant_slug?: string | null;
  content?: any; // JSONB content from DB
  published_at?: string | null; // ISO timestamp
  sections?: any[]; // related sections (if included by the API)
}

