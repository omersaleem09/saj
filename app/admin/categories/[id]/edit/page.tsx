import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import CategoryForm from '@/components/CategoryForm';
import type { Category } from '@/lib/types';

export default async function EditCategoryPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = createClient();
  const { data } = await supabase
    .from('categories')
    .select('*')
    .eq('id', params.id)
    .single();

  if (!data) notFound();

  return <CategoryForm mode="edit" initial={data as Category} />;
}
