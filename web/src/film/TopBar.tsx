import { useState } from 'react';
import { copy, whatsappLink } from './content';
import { foley } from './foleyInstance';
import { useLang } from './i18n';
import { WhatsAppGlyph } from './Sections';

export function TopBar() {
  const { t, lang, setLang } = useLang();
  const [sound, setSound] = useState(false);

  const toggleSound = async () => {
    if (sound) {
      foley.disable();
      setSound(false);
    } else {
      await foley.enable();
      setSound(true);
    }
  };

  return (
    <header className="topbar">
      <a className="topbar__brand" href="#film" dir="ltr" aria-label="Khalil Bachir, back to the start">
        <span className="topbar__k">khalil</span>
        <span className="topbar__dot">.</span>
        <span>bachir</span>
        <span className="topbar__caret" aria-hidden="true" />
      </a>
      <div className="topbar__tools">
        <button
          className={`topbar__sound${sound ? ' is-on' : ''}`}
          onClick={toggleSound}
          aria-pressed={sound}
          aria-label={`${t(copy.sound)}: ${sound ? t(copy.on) : t(copy.off)}`}
        >
          <svg className="spk" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" stroke="none" />
            {sound ? (
              <>
                <path d="M16.5 8.5a5 5 0 0 1 0 7" />
                <path d="M19 6a8.5 8.5 0 0 1 0 12" />
              </>
            ) : (
              <path d="m17 9 5 6m0-6-5 6" />
            )}
          </svg>
          <span className="eq" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="topbar__lbl">{t(copy.sound)}</span>
        </button>
        <button
          className="topbar__lang"
          onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
          aria-label={lang === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
        >
          {lang === 'en' ? 'ع' : 'EN'}
        </button>
        <a className="topbar__cta" href={whatsappLink(lang)} target="_blank" rel="noreferrer">
          <WhatsAppGlyph size={16} />
          <span>{t(copy.startProject)}</span>
        </a>
      </div>
    </header>
  );
}
