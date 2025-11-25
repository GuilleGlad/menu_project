export interface Item{
    id: string;
    restaurant_id?: string;
    sku?: string | null;
    name?: string;
    description?: string | null;
    image_url?: string | null;
    base_price?: number;
    currency_code?: string | null;
    vat_rate_id?: string | null;
    calories?: number | null;
    spicy_level?: number | null;
    is_available?: boolean;
    sort_order?: number;
    created_at?: string; // ISO timestamp
    updated_at?: string; // ISO timestamp
}