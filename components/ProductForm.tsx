'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Save,
  X,
  Upload,
  Loader2,
  ArrowLeft,
  Image as ImageIcon,
  Trash2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';
import type { Product, Category } from '@/lib/types';
import { slugify } from '@/lib/utils';

interface ProductFormProps {
  initial?: Partial<Product>;
  categories: Category[];
  mode: 'create' | 'edit';
}

export default function ProductForm({
  initial = {},
  categories,
  mode,
}: ProductFormProps) {
  const router = useRouter();
  const supabase = createClient();

  const [name, setName] = useState(initial.name || '');
  const [description, setDescription] = useState(initial.description || '');
  const [categoryId, setCategoryId] = useState(initial.category_id || '');
  const [metalType, setMetalType] = useState<'gold' | 'silver' | 'mixed'>(
    initial.metal_type || 'gold'
  );
  const [purity, setPurity] = useState(initial.purity || '');
  const [weight, setWeight] = useState(
    initial.weight_grams ? String(initial.weight_grams) : ''
  );
  const [price, setPrice] = useState(
    initial.price ? String(initial.price) : ''
  );
  const [stockStatus, setStockStatus] = useState<
    'in_stock' | 'out_of_stock' | 'made_to_order'
  >(initial.stock_status || 'in_stock');
  const [isFeatured, setIsFeatured] = useState(initial.is_featured || false);
  const [isActive, setIsActive] = useState(initial.is_active ?? true);
  const [imageUrl, setImageUrl] = useState(initial.image_url || '');
  const [additionalImages, setAdditionalImages] = useState<string[]>(
    (initial.additional_images as string[]) || []
  );

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    isMain = true
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be under 5MB');
      return;
    }

    setUploading(true);
    const filePath = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;

    const { error: upErr } = await supabase.storage
      .from('products')
      .upload(filePath, file, { cacheControl: '3600', upsert: false });

    if (upErr) {
      toast.error(`Upload failed: ${upErr.message}`);
      setUploading(false);
      return;
    }

    const { data } = supabase.storage.from('products').getPublicUrl(filePath);

    if (isMain) {
      setImageUrl(data.publicUrl);
    } else {
      setAdditionalImages((prev) => [...prev, data.publicUrl]);
    }

    toast.success('Image uploaded');
    setUploading(false);
    e.target.value = '';
  };

  const removeAdditionalImage = (idx: number) => {
    setAdditionalImages((prev) => prev.filter((_, i) => i !== idx));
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
      slug: slugify(name),
      description: description.trim() || null,
      category_id: categoryId || null,
      metal_type: metalType,
      purity: purity.trim() || null,
      weight_grams: weight ? parseFloat(weight) : null,
      price: price ? parseFloat(price) : null,
      stock_status: stockStatus,
      is_featured: isFeatured,
      is_active: isActive,
      image_url: imageUrl || null,
      additional_images: additionalImages.length > 0 ? additionalImages : null,
    };

    let error;
    if (mode === 'edit' && initial.id) {
      ({ error } = await supabase
        .from('products')
        .update(payload)
        .eq('id', initial.id));
    } else {
      ({ error } = await supabase.from('products').insert(payload));
    }

    if (error) {
      toast.error(error.message);
      setSaving(false);
      return;
    }

    toast.success(mode === 'edit' ? 'Product updated' : 'Product created');
    router.push('/admin/products');
    router.refresh();
  };

  return (
    <div>
      {/* Header */}
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-2 text-sm text-silver-400 hover:text-gold-400 mb-6 uppercase tracking-widest"
      >
        <ArrowLeft size={14} /> Back to Products
      </Link>

      <div className="mb-8">
        <p className="section-eyebrow mb-3">
          {mode === 'edit' ? 'Edit' : 'Create'}
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-gold-gradient">
          {mode === 'edit' ? 'Edit Product' : 'Add New Product'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-6">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic info */}
          <div className="luxe-card p-6 md:p-8">
            <h2 className="font-serif text-xl text-gold-gradient mb-6">
              Basic Information
            </h2>

            <div className="space-y-5">
              <div>
                <label className="label-luxe">Product Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. 22K Gold Bridal Necklace Set"
                  className="input-luxe"
                />
              </div>

              <div>
                <label className="label-luxe">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={5}
                  placeholder="Describe the piece — design, occasion, story..."
                  className="input-luxe resize-y"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-luxe">Category</label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="input-luxe"
                  >
                    <option value="">— Select category —</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="label-luxe">Metal Type *</label>
                  <select
                    value={metalType}
                    onChange={(e) => setMetalType(e.target.value as any)}
                    className="input-luxe"
                  >
                    <option value="gold">Gold</option>
                    <option value="silver">Silver</option>
                    <option value="mixed">Mixed</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label-luxe">Purity</label>
                  <input
                    type="text"
                    value={purity}
                    onChange={(e) => setPurity(e.target.value)}
                    placeholder="e.g. 22K, 24K, 925 Sterling"
                    className="input-luxe"
                  />
                </div>

                <div>
                  <label className="label-luxe">Weight (grams)</label>
                  <input
                    type="number"
                    step="0.001"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g. 25.5"
                    className="input-luxe"
                  />
                </div>
              </div>

              <div>
                <label className="label-luxe">Fixed Price (optional, leave blank for live rate)</label>
                <input
                  type="number"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g. 250000"
                  className="input-luxe"
                />
                <p className="text-xs text-silver-500 mt-1">
                  Most products use live WhatsApp rates. Set this only for fixed-priced items.
                </p>
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="luxe-card p-6 md:p-8">
            <h2 className="font-serif text-xl text-gold-gradient mb-6">Images</h2>

            <div className="space-y-5">
              <div>
                <label className="label-luxe">Main Image *</label>
                {imageUrl ? (
                  <div className="relative aspect-square w-full max-w-xs border border-gold-500/30 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={imageUrl} alt="Main" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setImageUrl('')}
                      className="absolute top-2 right-2 bg-red-500/90 text-white p-1.5 hover:bg-red-600"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <label className="border-2 border-dashed border-gold-500/30 hover:border-gold-500 p-12 flex flex-col items-center justify-center cursor-pointer transition-colors max-w-xs aspect-square">
                    <Upload className="text-gold-500 mb-3" size={28} />
                    <p className="text-silver-300 text-sm">Click to upload</p>
                    <p className="text-xs text-silver-500 mt-1">JPG, PNG, WebP (max 5MB)</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, true)}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div>
                <label className="label-luxe">Additional Images (optional)</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {additionalImages.map((img, idx) => (
                    <div key={idx} className="relative aspect-square border border-gold-500/30 overflow-hidden group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img} alt={`Extra ${idx + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeAdditionalImage(idx)}
                        className="absolute top-1 right-1 bg-red-500/90 text-white p-1 opacity-0 group-hover:opacity-100 transition"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                  <label className="border-2 border-dashed border-gold-500/30 hover:border-gold-500 aspect-square flex flex-col items-center justify-center cursor-pointer transition-colors">
                    <ImageIcon className="text-gold-500" size={20} />
                    <span className="text-xs text-silver-400 mt-2">Add more</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, false)}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {uploading && (
                <p className="flex items-center gap-2 text-xs text-gold-400">
                  <Loader2 className="animate-spin" size={14} /> Uploading…
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status */}
          <div className="luxe-card p-6">
            <h2 className="font-serif text-xl text-gold-gradient mb-6">Status</h2>

            <div className="space-y-5">
              <div>
                <label className="label-luxe">Stock Status</label>
                <select
                  value={stockStatus}
                  onChange={(e) => setStockStatus(e.target.value as any)}
                  className="input-luxe"
                >
                  <option value="in_stock">In Stock</option>
                  <option value="out_of_stock">Out of Stock</option>
                  <option value="made_to_order">Made to Order</option>
                </select>
              </div>

              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="w-5 h-5 accent-gold-500"
                />
                <div>
                  <p className="text-sm text-white">★ Featured Product</p>
                  <p className="text-xs text-silver-500">Show on homepage</p>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer group">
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
          </div>

          {/* Actions */}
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
                  <Save size={16} /> {mode === 'edit' ? 'Update Product' : 'Create Product'}
                </>
              )}
            </button>
            <Link
              href="/admin/products"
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
