import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isValidEmail } from '../utils/validateEmail';

const FREQUENCY_KEYS = ['subscribe.monthly', 'subscribe.biweekly', 'subscribe.weekly'];
const PREFERENCE_KEYS = ['subscribe.any', 'subscribe.light', 'subscribe.medium', 'subscribe.dark'];

export default function SubscribePage() {
  const { t } = useLanguage();
  useDocumentTitle(t('subscribe.title'));

  const [form, setForm] = useState({
    name: '', email: '', address: '',
    frequency: 'subscribe.monthly',
    preference: 'subscribe.any',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const set = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    setErrors(e => { const n = { ...e }; delete n[field]; return n; });
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = t('checkout.error.name');
    if (!isValidEmail(form.email)) e.email = t('checkout.error.email');
    if (!form.address.trim()) e.address = t('checkout.error.address');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 600);
  };

  if (submitted) {
    return (
      <main className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-sm">
          <div className="success-checkmark mx-auto mb-8">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="2"/>
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 className="font-display text-3xl text-soil mb-4">{t('subscribe.success')}</h2>
          <p className="text-muted text-sm leading-relaxed">{t('subscribe.success.desc')}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-32 pb-24 lg:pb-32">
      <div className="max-w-2xl mx-auto px-6">
        <header className="mb-12">
          <p className="handwritten text-baked mb-3">{t('subscribe.subtitle')}</p>
          <h1 className="font-display text-3xl sm:text-4xl text-soil mb-4">{t('subscribe.title')}</h1>
          <p className="text-muted text-sm leading-relaxed max-w-lg">{t('subscribe.desc')}</p>
        </header>

        <form onSubmit={handleSubmit} noValidate className="space-y-8">

          {/* Frequency */}
          <div>
            <p className="text-xs text-muted uppercase tracking-wider mb-3">{t('subscribe.frequency')}</p>
            <div className="flex flex-wrap gap-2">
              {FREQUENCY_KEYS.map(key => (
                <button
                  key={key}
                  type="button"
                  onClick={() => set('frequency', key)}
                  className={`px-4 py-2 text-sm border transition-colors ${
                    form.frequency === key
                      ? 'border-soil bg-cream text-soil'
                      : 'border-border/50 text-muted hover:border-border hover:text-soil'
                  }`}
                >
                  {t(key)}
                </button>
              ))}
            </div>
          </div>

          {/* Preference */}
          <div>
            <p className="text-xs text-muted uppercase tracking-wider mb-3">{t('subscribe.preference')}</p>
            <div className="flex flex-wrap gap-2">
              {PREFERENCE_KEYS.map(key => (
                <button
                  key={key}
                  type="button"
                  onClick={() => set('preference', key)}
                  className={`px-4 py-2 text-sm border transition-colors ${
                    form.preference === key
                      ? 'border-soil bg-cream text-soil'
                      : 'border-border/50 text-muted hover:border-border hover:text-soil'
                  }`}
                >
                  {t(key)}
                </button>
              ))}
            </div>
          </div>

          {/* Contact fields */}
          <div className="space-y-4 pt-4 border-t border-border/30">
            {[
              { field: 'name',    label: t('subscribe.name'),    type: 'text',  placeholder: t('checkout.name.placeholder') },
              { field: 'email',   label: t('subscribe.email'),   type: 'email', placeholder: t('checkout.email.placeholder') },
              { field: 'address', label: t('subscribe.address'), type: 'text',  placeholder: t('checkout.address.placeholder') },
            ].map(({ field, label, type, placeholder }) => (
              <div key={field} className="form-field">
                <label>{label} *</label>
                <input
                  type={type}
                  value={form[field]}
                  placeholder={placeholder}
                  onChange={e => set(field, e.target.value)}
                />
                {errors[field] && <span className="field-error">{errors[field]}</span>}
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="cart-checkout-btn w-full py-4 font-display tracking-wide text-base"
          >
            {submitting ? '...' : t('subscribe.submit')}
          </button>
        </form>
      </div>
    </main>
  );
}
