import { createClient } from '@/lib/supabase/server';
import ProductForm from '@/components/ProductForm';
import type { Category } from '@/lib/types';

export default async function NewProductPage() {
  const supabase = createClient();
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('display_order');

  return (
    <ProductForm
      mode="create"
      categories={(categories as Category[]) || []}
    />
  );
}
