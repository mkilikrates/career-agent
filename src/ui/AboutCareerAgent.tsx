// "What is Career Agent" block on the language-selection screen (R41.9).
//
// The language screen is the first thing a visitor sees, so it also says what
// the project is: a local-first career assistant that builds an evidence-backed
// profile from the user's own documents, coaches STAR interview answers, and
// generates tailored CVs, with files staying on the device.
//
// The parent passes a translator bound to the language highlighted in the
// selector, so the text can be read in either Tier-1 language before the user
// confirms. All strings come from `locales/` (R41.8).
import type { TFunction } from 'i18next';
import { Card, Stack, tokens } from './design-system';

export interface AboutCareerAgentProps {
  /** Translator bound to the language being shown. */
  readonly t: TFunction;
  /** BCP-47 code of that language, so the block is marked with the right `lang`. */
  readonly lang: string;
}

const POINT_KEYS = [
  'language.about.point1',
  'language.about.point2',
  'language.about.point3',
  'language.about.point4',
] as const;

const textStyle = {
  fontFamily: tokens.typography.fontFamily.base,
  fontSize: tokens.typography.scale.base,
  lineHeight: tokens.typography.lineHeight.base,
  color: tokens.colour.text,
  margin: 0,
} as const;

export function AboutCareerAgent({ t, lang }: AboutCareerAgentProps) {
  return (
    <section lang={lang} aria-label={t('app.title')} data-about-career-agent>
      <Stack gap="md">
        <p
          style={{
            ...textStyle,
            fontSize: tokens.typography.scale.lg,
            fontWeight: tokens.typography.weight.medium,
            color: tokens.colour.muted,
          }}
        >
          {t('language.about.tagline')}
        </p>
        <p style={textStyle}>{t('language.about.summary')}</p>
        <div>
          <p style={{ ...textStyle, fontWeight: tokens.typography.weight.bold }}>
            {t('language.about.pointsHeading')}
          </p>
          <ul style={{ ...textStyle, paddingLeft: tokens.spacing.xl }}>
            {POINT_KEYS.map((key) => (
              <li key={key}>{t(key)}</li>
            ))}
          </ul>
        </div>
        <Card>
          <p style={textStyle}>{t('language.about.privacy')}</p>
        </Card>
      </Stack>
    </section>
  );
}
