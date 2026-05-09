'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Save, X, Upload, Loader2, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import { slugify } from '@/lib/utils';
import type { Category } from '@/lib/types';

interface CategoryFormProps {
  initial?: Partial<Category>;
  mode: 'create' | 'edit';
}

export default function CategoryForm({ initial = {}, mode }: CategoryFormProps) {
  const router = useRouter();
  const supabase = createClient();

  const [name, setName] = useState(initial.name || '');
  const [slug, setSlug] = useState(initial.slug || '');
  const [description, setDescription] = useState(initial.description || '');
  const [imageUrl, setImageUrl] = useState(initial.image_url || '');
  const [displayOrder, setDisplayOrder] = useState(
    initial.display_order ?? 0
  );
  const [isActive, setIsActive] = useState(initial.is_active ?? true);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleNameChange = (val: string) => {
    setName(val);
    if (mode === 'create' || !slug) {
      setSlug(slugify(val));
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be under 5MB');
      return;
    }

    setUploading(true);
    const filePath = `categories/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;

    const { error: upErr } = await supabase.storage
      .from('products')
      .upload(filePath, file, { cacheControl: '3600', upsert: false });

    if (upErr) {
      toast.error(`Upload failed: ${upErr.message}`);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from('products').getPublicUrl(filePath);
    setImageUrl(data.publicUrl);
    toast.success('Image uploaded');
    setUploading(false);
    e.target.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Name is required');
      return;
    }

    setSaving(true);

    const payload = {
      name: name.trim(),
      slug: slug || slugify(name),
      description: description.trim() || null,
      image_url: imageUrl || null,
      display_order: displayOrder,
      is_active: isActive,
    };

    let error;
    if (mode === 'edit' && initial.id) {
      ({ error } = await supabase
        .from('categories')
        .update(payload)
        .eq('id', initial.id));
    } else {
      ({ error } = await supabase.from('categories').insert(payload));
    }

    if (error) {
      toast.error(error.message);
      setSaving(false);
      return;
    }

    toast.success(mode === 'edit' ? 'Category updated' : 'Category created');
    router.push('/admin/categories');
    router.refresh();
  };

  return (
    <div>
      <Link
        href="/admin/categories"
        className="inline-flex items-center gap-2 text-sm text-silver-400 hover:text-gold-400 mb-6 uppercase tracking-widest"
      >
        <ArrowLeft size={14} /> Back to Categories
      </Link>

      <div className="mb-8">
        <p className="section-eyebrow mb-3">{mode === 'edit' ? 'Edit' : 'Create'}</p>
        <h1 className="font-serif text-4xl md:text-5xl text-gold-gradient">
          {mode === 'edit' ? 'Edit Category' : 'Add New Category'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-6 max-w-5xl">
        <div className="lg:col-span-2 luxe-card p-6 md:p-8 space-y-5">
          <div>
            <label className="label-luxe">Category Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g. Gold Rings"
              className="input-luxe"
            />
          </div>

          <div>
            <label className="label-luxe">URL Slug</label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(slugify(e.target.value))}
              placeholder="gold-rings"
              className="input-luxe"
            />
            <p className="text-xs text-silver-500 mt-1">
              Auto-generated from name. Used in URLs: /products?category={slug || 'your-slug'}
            </p>
          </div>

          <div>
            <label className="label-luxe">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="Brief description shown on category cards..."
              className="input-luxe resize-y"
            />
          </div>

          <div>
            <label className="label-luxe">Cover Image</label>
            {imageUrl ? (
              <div className="relative aspect-video w-full max-w-md border border-gold-500/30 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageUrl} alt="Cover" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setImageUrl('')}
                  className="absolute top-2 right-2 bg-red-500/90 text-white p-1.5 hover:bg-red-600"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <label className="border-2 border-dashed border-gold-500/30 hover:border-gold-500 p-12 flex flex-col items-center justify-center cursor-pointer transition-colors max-w-md aspect-video">
                <Upload className="text-gold-500 mb-3" size={28} />
                <p className="text-silver-300 text-sm">Click to upload cover image</p>
                <p className="text-xs text-silver-500 mt-1">JPG, PNG, WebP (max 5MB)</p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            )}
            {uploading && (
              <p className="flex items-center gap-2 text-xs text-gold-400 mt-2">
                <Loader2 className="animate-spin" size={14} /> Uploading…
              </p>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="luxe-card p-6 space-y-5">
            <h2 className="font-serif text-xl text-gold-gradient">Settings</h2>
            <div>
              <label className="label-luxe">Display Order</label>
              <input
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(parseInt(e.target.value) || 0)}
                className="input-luxe"
              />
              <p className="text-xs text-silver-500 mt-1">
                Lower numbers appear first.
              </p>
            </div>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-5 h-5 accent-gold-500"
              />
              <div>
                <p className="text-sm text-white">Active / Visible</p>
                <p className="text-xs text-silver-500">Show on site</p>
              </div>
            </label>
          </div>

          <div className="luxe-card p-6 sticky top-6">
            <button
              type="submit"
              disabled={saving || uploading}
              className="btn-gold w-full disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="animate-spin" size={16} />
              ) : (
                <>
                  <Save size={16} /> {mode === 'edit' ? 'Update' : 'Create'}
                </>
              )}
            </button>
            <Link
              href="/admin/categories"
              className="block text-center mt-3 text-xs text-silver-500 hover:text-gold-400 uppercase tracking-widest"
            >
              Cancel
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}
