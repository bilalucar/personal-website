import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EVENT_NAMES,
  MAX_EVENT_NAME_LENGTH,
  MAX_PARAM_VALUE_LENGTH,
  buildEventParams,
  parseTrackDataset,
  trackAttributes
} from './events.ts';

const common = { lang: 'en' };

/** What `element.dataset` returns for the given `data-*` attributes. */
const toDataset = (attributes) =>
  Object.fromEntries(
    Object.entries(attributes).map(([name, value]) => [
      name.slice('data-'.length).replace(/-([a-z])/g, (_, char) => char.toUpperCase()),
      value
    ])
  );

describe('event catalogue', () => {
  it('uses GA4-compatible event names', () => {
    for (const name of EVENT_NAMES) {
      assert.match(name, /^[a-z][a-z0-9_]*$/);
      assert.ok(name.length <= MAX_EVENT_NAME_LENGTH, name);
    }
  });
});

describe('trackAttributes', () => {
  it('turns params into kebab-case data attributes', () => {
    assert.deepEqual(
      trackAttributes('menu_click', {
        link_id: 'home',
        link_text: 'Ana Sayfa',
        link_url: '/',
        menu_location: 'header'
      }),
      {
        'data-track': 'menu_click',
        'data-track-link-id': 'home',
        'data-track-link-text': 'Ana Sayfa',
        'data-track-link-url': '/',
        'data-track-menu-location': 'header'
      }
    );
  });

  it('supports events without params', () => {
    assert.deepEqual(trackAttributes('skip_link_click', {}), { 'data-track': 'skip_link_click' });
  });
});

describe('parseTrackDataset', () => {
  it('round-trips trackAttributes through element.dataset', () => {
    const params = { item_type: 'experience', item_id: 'letgo', click_location: 'home' };

    assert.deepEqual(parseTrackDataset(toDataset(trackAttributes('detail_click', params))), {
      name: 'detail_click',
      params
    });
  });

  it('ignores unrelated data attributes', () => {
    assert.deepEqual(parseTrackDataset({ track: 'skip_link_click', tracking: 'x', foo: 'bar' }), {
      name: 'skip_link_click',
      params: {}
    });
  });

  it('returns null for unknown or missing events', () => {
    assert.equal(parseTrackDataset({ track: 'unknown_event' }), null);
    assert.equal(parseTrackDataset({ trackLinkId: 'home' }), null);
  });
});

describe('buildEventParams', () => {
  it('adds the common params', () => {
    assert.deepEqual(buildEventParams({ platform: 'github', click_location: 'footer' }, common), {
      platform: 'github',
      click_location: 'footer',
      lang: 'en'
    });
  });

  it('lets the common params win over event params with the same name', () => {
    assert.equal(buildEventParams({ lang: 'xx' }, common).lang, 'en');
  });

  it('trims, collapses whitespace and truncates string values', () => {
    const params = buildEventParams({ link_text: `  Ana \n  Sayfa ${'x'.repeat(200)}` }, common);

    assert.ok(params.link_text.startsWith('Ana Sayfa x'));
    assert.equal(params.link_text.length, MAX_PARAM_VALUE_LENGTH);
  });

  it('drops empty values, invalid names and non-primitive values', () => {
    assert.deepEqual(
      buildEventParams({ empty: '  ', 'Bad-Name': 'x', obj: { a: 1 }, undef: undefined, count: 2 }, common),
      { count: 2, lang: 'en' }
    );
  });

  it('drops params that gtag reserves for configuration', () => {
    assert.deepEqual(buildEventParams({ page_path: '/x', send_to: 'G-1', platform: 'github' }, common), {
      platform: 'github',
      lang: 'en'
    });
  });

  it('keeps debug_mode when set', () => {
    assert.equal(buildEventParams({}, { ...common, debug_mode: true }).debug_mode, true);
  });
});
