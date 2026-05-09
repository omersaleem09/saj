export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string | null;
  description: string | null;
  category_id: string | null;
  metal_type: 'gold' | 'silver' | 'mixed';
  purity: string | null;
  weight_grams: number | null;
  image_url: string | null;
  additional_images: string[] | null;
  price: number | null;
  stock_status: 'in_stock' | 'out_of_stock' | 'made_to_order';
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  category?: Category | null;
}

export interface SiteSetting {
  id: string;
  key: string;
  value: string | null;
  updated_at: string;
}
