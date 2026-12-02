import { useEffect, useState } from 'react';
import type { Module } from '../../model';
import { settingsApi, type SiteSettingItem } from '../../services/api';
import { Button } from '../../components/ui/Button';
import { Field } from '../../components/ui/Field';

const MODULE_SETTING_KEY: Partial<Record<Module, { key: string; title: string; hint: string }>> = {
  'Club information': {
    key: 'club-info',
    title: 'Club Information & Sections',
    hint: 'Manage club identity, stadium details, management, scouts, careers, and section descriptions.',
  },
  'Homepage': {
    key: 'homepage',
    title: 'Homepage Content & Campaign Copy',
    hint: 'Manage hero headlines, home-shirt campaign copy, and featured calls to action.',
  },
  'SEO': {
    key: 'seo',
    title: 'SEO & Social Metadata',
    hint: 'Manage site title, meta description, canonical URL, and social sharing defaults.',
  },
  'Supporters': {
    key: 'supporters',
    title: 'Supporters & Beacons Guide',
    hint: 'Manage Beacons supporter group copy, matchday stand entrances, and fan links.',
  },
};

export function SiteSettingsEditor({ module }: { module: Module }) {
  const meta = MODULE_SETTING_KEY[module];
  const [text, setText] = useState('{}');
  const [description, setDescription] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!meta) return;
    let active = true;
    setNotice('');
    setError('');
    settingsApi
      .list()
      .then((rows: SiteSettingItem[]) => {
        if (!active) return;
        const found = rows.find((r) => r.key === meta.key);
        setText(JSON.stringify(found?.value ?? {}, null, 2));
        setDescription(found?.description ?? meta.hint);
      })
      .catch(() => {
        if (active) setError('Unable to load settings.');
      });
    return () => {
      active = false;
    };
  }, [meta]);

  if (!meta) return null;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!meta || busy) return;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const parsed = JSON.parse(text);
      await settingsApi.upsert(meta.key, parsed, description);
      setNotice('Saved to database.');
    } catch {
      setError('Invalid JSON or save failed.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel" style={{ display: 'grid', gap: 14 }}>
      <div>
        <h2>{meta.title}</h2>
        <p>{meta.hint}</p>
      </div>
      <form onSubmit={save} style={{ display: 'grid', gap: 12 }}>
        <Field label="Description">
          <input value={description} onChange={(e) => setDescription(e.target.value)} />
        </Field>
        <Field label={`Content JSON (key: ${meta.key})`}>
          <textarea
            rows={16}
            style={{ fontFamily: 'monospace', fontSize: 12 }}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </Field>
        {notice && <p role="status">{notice}</p>}
        {error && <p role="alert">{error}</p>}
        <div>
          <Button variant="primary" disabled={busy}>
            {busy ? 'Saving…' : 'Save settings'}
          </Button>
        </div>
      </form>
    </section>
  );
}
