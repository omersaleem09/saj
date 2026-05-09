import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import ProductForm from '@/components/ProductForm';
import type { Category, Product } from '@/lib/types';

export default async function EditProductPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = createClient();

  const [{ data: product }, { data: categories }] = await Promise.all([
    supabase.from('products').select('*').eq('id', params.id).single(),
    supabase.from('categories').select('*').order('display_order'),
  ]);

  if (!product) notFound();

  return (
    <ProductForm
      mode="edit"
      initial={product as Product}
      categories={(categories as Category[]) || []}
    />
  );
}
