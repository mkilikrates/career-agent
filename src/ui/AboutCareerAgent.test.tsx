// Tests for the "what is Career Agent" block on the language screen (R41.9).

import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createI18n, SUPPORTED_LANGUAGES } from '@core/locale';
import en from '../../locales/en.json';
import ptBR from '../../locales/pt-BR.json';
import { AboutCareerAgent } from './AboutCareerAgent';

const render = async (shown: 'en' | 'pt-BR', active: 'en' | 'pt-BR' = 'en') => {
  const i18n = await createI18n(active);
  return renderToStaticMarkup(<AboutCareerAgent t={i18n.getFixedT(shown)} lang={shown} />);
};

describe('AboutCareerAgent (R41.9)', () => {
  it('both locale files define the same, non-empty "about" strings', () => {
    expect(Object.keys(ptBR.language.about).sort()).toEqual(Object.keys(en.language.about).sort());
    for (const value of [...Object.values(en.language.about), ...Object.values(ptBR.language.about)]) {
      expect(value.trim().length).toBeGreaterThan(0);
    }
  });

  for (const lang of SUPPORTED_LANGUAGES) {
    it(`renders the tagline, summary, points and privacy note in ${lang}`, async () => {
      const markup = await render(lang);
      expect(markup).toContain(`lang="${lang}"`);
      expect(markup).not.toContain('language.about.');
      const strings = (lang === 'en' ? en : ptBR).language.about;
      expect(markup).toContain(strings.pointsHeading);
      expect(markup.match(/<li>/g)).toHaveLength(4);
      // The privacy note always mentions files staying on the device.
      expect(markup).toContain(lang === 'en' ? 'Your files stay on your device' : 'Seus arquivos ficam no seu dispositivo');
    });
  }

  it('shows the highlighted language even when the active language differs', async () => {
    const markup = await render('pt-BR', 'en');
    expect(markup).toContain('Um assistente de carreira local');
    expect(markup).not.toContain('A local-first career assistant');
  });
});
