'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Edit, Trash2, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';

export default function CategoryRowActions({
  categoryId,
  categoryName,
}: {
  categoryId: string;
  categoryName: string;
}) {
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleDelete = async () => {
    if (
      !confirm(
        `Delete category "${categoryName}"? Products in this category will become uncategorized but will not be deleted.`
      )
    )
      return;

    setDeleting(true);
    const { error } = await supabase
      .from('categories')
      .delete()
      .eq('id', categoryId);

    if (error) {
      toast.error(error.message);
      setDeleting(false);
      return;
    }

    toast.success('Category deleted');
    router.refresh();
  };

  return (
    <div className="inline-flex items-center gap-1">
      <Link
        href={`/admin/categories/${categoryId}/edit`}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold-400 hover:text-gold-300 px-3 py-2"
      >
        <Edit size={14} /> Edit
      </Link>
      <button
        onClick={handleDelete}
        disabled={deleting}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-red-400 hover:text-red-300 px-3 py-2 disabled:opacity-50"
      >
        {deleting ? (
          <Loader2 size={14} className="animate-spin" />
        ) : (
          <Trash2 size={14} />
        )}
        Delete
      </button>
    </div>
  );
}
