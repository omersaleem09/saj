-- =====================================================================
-- GOLD & SILVER WEBSITE - SUPABASE DATABASE SCHEMA
-- =====================================================================
-- Run this entire file in your Supabase SQL Editor
-- (Project Dashboard → SQL Editor → New Query → Paste & Run)
-- =====================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================================
-- TABLE: categories
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  display_order INT DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_categories_slug ON public.categories(slug);
CREATE INDEX IF NOT EXISTS idx_categories_active ON public.categories(is_active);

-- =====================================================================
-- TABLE: products
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE,
  description TEXT,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  metal_type TEXT CHECK (metal_type IN ('gold', 'silver', 'mixed')) DEFAULT 'gold',
  purity TEXT,                      -- e.g. "22K", "24K", "925 Sterling"
  weight_grams NUMERIC(10, 3),      -- weight in grams
  image_url TEXT,
  additional_images TEXT[],         -- array of additional image URLs
  price NUMERIC(12, 2),             -- optional fixed price (most use live rates)
  stock_status TEXT CHECK (stock_status IN ('in_stock', 'out_of_stock', 'made_to_order')) DEFAULT 'in_stock',
  is_featured BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products(slug);
CREATE INDEX IF NOT EXISTS idx_products_featured ON public.products(is_featured);
CREATE INDEX IF NOT EXISTS idx_products_active ON public.products(is_active);
CREATE INDEX IF NOT EXISTS idx_products_metal ON public.products(metal_type);

-- =====================================================================
-- TABLE: site_settings (for dynamic site config: live rates, hero text, etc.)
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key TEXT NOT NULL UNIQUE,
  value TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed common settings keys
INSERT INTO public.site_settings (key, value) VALUES
  ('gold_rate_24k', '0'),
  ('gold_rate_22k', '0'),
  ('silver_rate', '0'),
  ('rate_currency', 'PKR'),
  ('rate_unit', 'per tola'),
  ('rates_updated_at', NOW()::TEXT)
ON CONFLICT (key) DO NOTHING;

-- =====================================================================
-- AUTO-UPDATE updated_at TRIGGERS
-- =====================================================================
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_categories_updated ON public.categories;
CREATE TRIGGER trg_categories_updated
  BEFORE UPDATE ON public.categories
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_products_updated ON public.products;
CREATE TRIGGER trg_products_updated
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_settings_updated ON public.site_settings;
CREATE TRIGGER trg_settings_updated
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- =====================================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================================
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Public read policies (anyone can view active items)
DROP POLICY IF EXISTS "Public read active categories" ON public.categories;
CREATE POLICY "Public read active categories"
  ON public.categories FOR SELECT
  USING (is_active = true);

DROP POLICY IF EXISTS "Public read active products" ON public.products;
CREATE POLICY "Public read active products"
  ON public.products FOR SELECT
  USING (is_active = true);

DROP POLICY IF EXISTS "Public read settings" ON public.site_settings;
CREATE POLICY "Public read settings"
  ON public.site_settings FOR SELECT
  USING (true);

-- Authenticated users (admins) can do everything
DROP POLICY IF EXISTS "Auth full access categories" ON public.categories;
CREATE POLICY "Auth full access categories"
  ON public.categories FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Auth full access products" ON public.products;
CREATE POLICY "Auth full access products"
  ON public.products FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Auth full access settings" ON public.site_settings;
CREATE POLICY "Auth full access settings"
  ON public.site_settings FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- =====================================================================
-- STORAGE BUCKET FOR PRODUCT IMAGES
-- =====================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('products', 'products', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies
DROP POLICY IF EXISTS "Public read product images" ON storage.objects;
CREATE POLICY "Public read product images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'products');

DROP POLICY IF EXISTS "Auth upload product images" ON storage.objects;
CREATE POLICY "Auth upload product images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'products' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Auth update product images" ON storage.objects;
CREATE POLICY "Auth update product images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'products' AND auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Auth delete product images" ON storage.objects;
CREATE POLICY "Auth delete product images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'products' AND auth.role() = 'authenticated');

-- =====================================================================
-- SEED DATA (Optional starter categories)
-- =====================================================================
INSERT INTO public.categories (name, slug, description, display_order) VALUES
  ('Gold Necklaces', 'gold-necklaces', 'Exquisite gold necklaces crafted with timeless elegance', 1),
  ('Gold Rings', 'gold-rings', 'Premium gold rings for every occasion', 2),
  ('Gold Earrings', 'gold-earrings', 'Stunning gold earrings to elevate your style', 3),
  ('Gold Bangles', 'gold-bangles', 'Traditional and contemporary gold bangles', 4),
  ('Silver Jewelry', 'silver-jewelry', 'Sterling silver pieces of refined craftsmanship', 5),
  ('Silver Coins & Bullion', 'silver-bullion', 'Investment-grade silver coins and bars', 6),
  ('Gold Coins & Bullion', 'gold-bullion', 'Pure gold coins and investment bars', 7)
ON CONFLICT (name) DO NOTHING;

-- =====================================================================
-- DONE
-- =====================================================================
-- After running this:
-- 1. Go to Authentication → Users → Add User to create your admin account
-- 2. Use that email/password to log in at /admin/login on your site
-- =====================================================================
