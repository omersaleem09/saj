import { createClient } from '@/lib/supabase/server';
import SettingsForm from './SettingsForm';

export const dynamic = 'force-dynamic';

export default async function SettingsPage() {
  const supabase = createClient();
  const { data } = await supabase.from('site_settings').select('*');

  const settings = (data || []).reduce<Record<string, string>>(
    (acc, s) => ({ ...acc, [s.key]: s.value || '' }),
    {}
  );

  return (
    <div>
      <div className="mb-10">
        <p className="section-eyebrow mb-3">Configure</p>
        <h1 className="font-serif text-4xl md:text-5xl text-gold-gradient">
          Settings & Rates
        </h1>
        <p className="mt-3 text-silver-400">
          Update your live gold and silver rates that appear on the homepage.
        </p>
      </div>

      <SettingsForm initial={settings} />
    </div>
  );
}
