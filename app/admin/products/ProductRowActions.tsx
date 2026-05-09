'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Edit, Trash2, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';

export default function ProductRowActions({
  productId,
  productName,
}: {
  productId: string;
  productName: string;
}) {
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleDelete = async () => {
    if (!confirm(`Delete "${productName}"? This cannot be undone.`)) return;

    setDeleting(true);
    const { error } = await supabase.from('products').delete().eq('id', productId);

    if (error) {
      toast.error(error.message);
      setDeleting(false);
      return;
    }

    toast.success('Product deleted');
    router.refresh();
  };

  return (
    <div className="inline-flex items-center gap-1">
      <Link
        href={`/admin/products/${productId}/edit`}
        className="p-2 text-gold-400 hover:bg-gold-500/10 transition-colors"
        title="Edit"
      >
        <Edit size={16} />
      </Link>
      <button
        onClick={handleDelete}
        disabled={deleting}
        className="p-2 text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-50"
        title="Delete"
      >
        {deleting ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
      </button>
    </div>
  );
}
