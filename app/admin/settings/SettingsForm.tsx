'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { createClient } from '@/lib/supabase/client';

interface SettingsFormProps {
  initial: Record<string, string>;
}

export default function SettingsForm({ initial }: SettingsFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const [saving, setSaving] = useState(false);

  const [gold24k, setGold24k] = useState(initial.gold_rate_24k || '0');
  const [gold22k, setGold22k] = useState(initial.gold_rate_22k || '0');
  const [silver, setSilver] = useState(initial.silver_rate || '0');
  const [currency, setCurrency] = useState(initial.rate_currency || 'PKR');
  const [unit, setUnit] = useState(initial.rate_unit || 'per tola');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const updates = [
      { key: 'gold_rate_24k', value: gold24k },
      { key: 'gold_rate_22k', value: gold22k },
      { key: 'silver_rate', value: silver },
      { key: 'rate_currency', value: currency },
      { key: 'rate_unit', value: unit },
      { key: 'rates_updated_at', value: new Date().toISOString() },
    ];

    // Upsert each setting
    for (const u of updates) {
      const { error } = await supabase
        .from('site_settings')
        .upsert(u, { onConflict: 'key' });
      if (error) {
        toast.error(error.message);
        setSaving(false);
        return;
      }
    }

    toast.success('Rates updated');
    setSaving(false);
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-6 max-w-5xl">
      <div className="lg:col-span-2 luxe-card p-6 md:p-8 space-y-6">
        <div>
          <h2 className="font-serif text-xl text-gold-gradient mb-1">Live Metal Rates</h2>
          <p className="text-xs text-silver-500">
            These appear on the homepage and as a reference for customers.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="label-luxe">Currency</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="input-luxe"
            >
              <option value="PKR">PKR (Pakistani Rupee)</option>
              <option value="USD">USD (US Dollar)</option>
              <option value="AED">AED (UAE Dirham)</option>
              <option value="GBP">GBP (British Pound)</option>
              <option value="EUR">EUR (Euro)</option>
              <option value="INR">INR (Indian Rupee)</option>
              <option value="SAR">SAR (Saudi Riyal)</option>
            </select>
          </div>

          <div>
            <label className="label-luxe">Unit</label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="input-luxe"
            >
              <option value="per tola">Per Tola</option>
              <option value="per gram">Per Gram</option>
              <option value="per ounce">Per Ounce</option>
              <option value="per 10 grams">Per 10 Grams</option>
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          <div>
            <label className="label-luxe">Gold 24K Rate</label>
            <input
              type="number"
              step="0.01"
              value={gold24k}
              onChange={(e) => setGold24k(e.target.value)}
              placeholder="0"
              className="input-luxe"
            />
          </div>

          <div>
            <label className="label-luxe">Gold 22K Rate</label>
            <input
              type="number"
              step="0.01"
              value={gold22k}
              onChange={(e) => setGold22k(e.target.value)}
              placeholder="0"
              className="input-luxe"
            />
          </div>

          <div>
            <label className="label-luxe">Silver Rate</label>
            <input
              type="number"
              step="0.01"
              value={silver}
              onChange={(e) => setSilver(e.target.value)}
              placeholder="0"
              className="input-luxe"
            />
          </div>
        </div>

        <div className="border border-gold-500/20 p-5 bg-ink-700/30">
          <p className="text-xs uppercase tracking-widest text-gold-500 mb-3">Preview</p>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-widest text-silver-500">24K</p>
              <p className="font-serif text-xl text-gold-gradient mt-1">
                {currency} {Number(gold24k).toLocaleString()}
              </p>
            </div>
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-widest text-silver-500">22K</p>
              <p className="font-serif text-xl text-gold-gradient mt-1">
                {currency} {Number(gold22k).toLocaleString()}
              </p>
            </div>
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-widest text-silver-500">Silver</p>
              <p className="font-serif text-xl text-silver-300 mt-1">
                {currency} {Number(silver).toLocaleString()}
              </p>
            </div>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-silver-500 text-center mt-3">{unit}</p>
        </div>
      </div>

      <div>
        <div className="luxe-card p-6 sticky top-6">
          <button type="submit" disabled={saving} className="btn-gold w-full disabled:opacity-50">
            {saving ? (
              <Loader2 className="animate-spin" size={16} />
            ) : (
              <>
                <Save size={16} /> Save Rates
              </>
            )}
          </button>
          {initial.rates_updated_at && (
            <p className="text-[10px] uppercase tracking-widest text-silver-500 text-center mt-4">
              Last updated: {new Date(initial.rates_updated_at).toLocaleString()}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
