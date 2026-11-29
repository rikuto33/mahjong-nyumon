import { useI18n } from '../i18n/I18nContext';
import { LANGS } from '../i18n/translate';
import { useApp } from './AppContext';
import type { Navigate } from './routes';

export function TitleScreen({ navigate }: { navigate: Navigate }) {
  const { t } = useI18n();
  const { settings, updateSettings } = useApp();
  return (
    <main className="screen title-screen">
      <div className="title-lang" role="radiogroup" aria-label={t('title.language')}>
        <span className="title-lang-label">{t('title.language')}</span>
        <div className="segmented">
          {LANGS.map((lang) => (
            <button
              key={lang}
              role="radio"
              aria-checked={settings.lang === lang}
              className={settings.lang === lang ? 'active' : ''}
              onClick={() => updateSettings({ lang })}
            >
              {t(`language.${lang}`)}
            </button>
          ))}
        </div>
      </div>

      <h1 className="app-title">{t('app.title')}</h1>
      <p className="app-subtitle">{t('app.subtitle')}</p>

      <nav className="menu">
        <button className="btn btn-primary" onClick={() => navigate({ name: 'stage', stage: 'intro' })}>
          {t('title.start')}
        </button>
        <button className="btn" onClick={() => navigate({ name: 'stages' })}>
          {t('title.continue')}
        </button>
        <button className="btn" onClick={() => navigate({ name: 'yakuDex', back: { name: 'title' } })}>
          {t('title.yakuDex')}
        </button>
        <button className="btn" onClick={() => navigate({ name: 'settings' })}>
          {t('title.settings')}
        </button>
      </nav>
    </main>
  );
}
