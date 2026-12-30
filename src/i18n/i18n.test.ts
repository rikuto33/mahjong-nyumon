import { describe, expect, it } from 'vitest';
import { allKeys, formatNumber, translate } from './translate';

describe('i18n', () => {
  it('de・ja・uk・en のキーが一致する', () => {
    expect(allKeys('ja')).toEqual(allKeys('de'));
    expect(allKeys('uk')).toEqual(allKeys('de'));
    expect(allKeys('en')).toEqual(allKeys('de'));
  });

  it('プレースホルダー {x} が言語間で一致する', () => {
    const ph = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(',');
    for (const key of allKeys('de')) {
      for (const lang of ['ja', 'uk', 'en'] as const) {
        expect(ph(translate(lang, key as never)), `${lang}:${key}`).toBe(ph(translate('de', key as never)));
      }
    }
  });

  it('空の文字列がない', () => {
    for (const lang of ['de', 'ja', 'uk', 'en'] as const) {
      for (const key of allKeys(lang)) {
        expect(translate(lang, key as never).trim(), `${lang}:${key}`).not.toBe('');
      }
    }
  });

  it('言語ごとに訳を返す', () => {
    expect(translate('de', 'title.settings')).toBe('Einstellungen');
    expect(translate('ja', 'title.settings')).toBe('設定');
  });

  it('存在しないキーはキー自体を返す', () => {
    expect(translate('ja', 'no.such.key' as never)).toBe('no.such.key');
  });

  it('数の桁区切りが言語に合う', () => {
    expect(formatNumber('de', 25000)).toBe('25.000');
    expect(formatNumber('ja', 25000)).toBe('25,000');
    expect(formatNumber('en', 25000)).toBe('25,000');
    expect(formatNumber('uk', 25000).replace(/\s/g, ' ')).toBe('25 000');
    expect(formatNumber('en', -1000)).toBe('-1,000');
  });
});
