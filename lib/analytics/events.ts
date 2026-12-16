/**
 * Event catalogue and pure helpers for click tracking.
 *
 * This file has no runtime imports so that it can be used from server
 * components, client components and plain `node --test` alike.
 * Event and parameter names are registered in GA4, so treat them as a public
 * contract: add new ones freely, but do not rename existing ones.
 * See docs/analytics.md for the full catalogue.
 */

export type Lang = 'tr' | 'en';

export type ItemType = 'project' | 'experience' | 'education';

export type MenuLinkId = 'home' | 'projects' | 'experience' | 'education' | 'contact';

export type ProjectLinkId = 'download' | 'source';

export type SocialPlatform = 'github' | 'linkedin' | 'medium' | 'whatsapp' | 'email' | 'phone' | 'webmaster_kitchen';

/** Params for each event, without the common params added by `buildEventParams`. */
export type EventParamsMap = {
  menu_click: {
    link_id: MenuLinkId;
    link_text: string;
    link_url: string;
    menu_location: 'header';
  };
  footer_click: {
    link_id: 'home' | 'privacy' | 'cookie_policy';
    link_url: string;
  };
  language_switch: {
    from_lang: Lang;
    to_lang: Lang;
    link_url: string;
  };
  detail_click: {
    item_type: ItemType;
    item_id: string;
    click_location: 'home' | 'list';
  };
  project_link_click: {
    link_id: ProjectLinkId;
    item_id: string;
    link_url: string;
  };
  article_click: {
    item_id: string;
    link_url: string;
    click_location: 'home';
  };
  social_click: {
    platform: SocialPlatform;
    click_location: 'footer' | 'contact' | 'about' | 'articles';
  };
  skip_link_click: Record<string, never>;
  not_found_click: {
    to_lang: Lang;
    link_url: string;
  };
};

export type EventName = keyof EventParamsMap;

export const EVENT_NAMES = [
  'menu_click',
  'footer_click',
  'language_switch',
  'detail_click',
  'project_link_click',
  'article_click',
  'social_click',
  'skip_link_click',
  'not_found_click'
] as const satisfies readonly EventName[];

export const isEventName = (value: unknown): value is EventName =>
  typeof value === 'string' && (EVENT_NAMES as readonly string[]).includes(value);

/** Params every event gets automatically. */
export type CommonParams = {
  lang: Lang;
  debug_mode?: true;
};

export type EventParamValue = string | number | boolean;

export type EventParams = Record<string, EventParamValue>;

/** GA4 limits: https://support.google.com/analytics/answer/9267744 */
export const MAX_EVENT_NAME_LENGTH = 40;
export const MAX_PARAM_NAME_LENGTH = 40;
export const MAX_PARAM_VALUE_LENGTH = 100;

const PARAM_NAME_PATTERN = /^[a-z][a-z0-9_]*$/;

/**
 * Names gtag treats as configuration fields instead of event params: they are
 * not sent as `ep.*` and some change the hit (e.g. `page_path` rewrites
 * `page_location`). Never use them in the catalogue.
 */
export const RESERVED_PARAM_NAMES = new Set([
  'page_path',
  'page_location',
  'page_title',
  'page_referrer',
  'send_to',
  'groups',
  'event_callback',
  'event_timeout',
  'transport_type',
  'user_id',
  'cookie_domain'
]);

/**
 * Merges the event params with the common params, drops empty or invalid
 * entries and trims string values to the GA4 limit.
 */
export const buildEventParams = (params: Record<string, unknown>, common: CommonParams): EventParams => {
  const result: EventParams = {};

  for (const [key, value] of Object.entries({ ...params, ...common })) {
    if (key.length > MAX_PARAM_NAME_LENGTH || !PARAM_NAME_PATTERN.test(key) || RESERVED_PARAM_NAMES.has(key)) {
      continue;
    }

    if (typeof value === 'string') {
      const trimmed = value.trim().replace(/\s+/g, ' ');

      if (trimmed) {
        result[key] = trimmed.slice(0, MAX_PARAM_VALUE_LENGTH);
      }
    } else if (typeof value === 'number' || typeof value === 'boolean') {
      result[key] = value;
    }
  }

  return result;
};

const camelToSnake = (value: string) => value.replace(/[A-Z]/g, (char) => `_${char.toLowerCase()}`);

const snakeToKebab = (value: string) => value.replace(/_/g, '-');

const TRACK_PREFIX = 'track';

/**
 * Reads an element's `dataset` (`data-track` and `data-track-*`) and returns
 * the event name and its params, e.g.
 * `data-track="menu_click" data-track-link-id="home"` ->
 * `{ name: 'menu_click', params: { link_id: 'home' } }`.
 * Returns `null` when the element has no known event.
 */
export const parseTrackDataset = (
  dataset: Record<string, string | undefined>
): { name: EventName; params: Record<string, string> } | null => {
  const name = dataset[TRACK_PREFIX];

  if (!isEventName(name)) {
    return null;
  }

  const params: Record<string, string> = {};

  for (const [key, value] of Object.entries(dataset)) {
    const rest = key.slice(TRACK_PREFIX.length);

    if (key.startsWith(TRACK_PREFIX) && /^[A-Z]/.test(rest) && value !== undefined) {
      params[camelToSnake(rest.charAt(0).toLowerCase() + rest.slice(1))] = value;
    }
  }

  return { name, params };
};

export type TrackAttributes = { 'data-track': EventName } & Record<`data-track-${string}`, string>;

/**
 * Builds the `data-track*` attributes for an element, type-checked against
 * the catalogue. Spread the result onto the element:
 * `<a {...trackAttributes('social_click', { platform: 'github', click_location: 'footer' })}>`.
 */
export const trackAttributes = <Name extends EventName>(name: Name, params: EventParamsMap[Name]): TrackAttributes => {
  const attributes: TrackAttributes = { 'data-track': name };

  for (const [key, value] of Object.entries(params as Record<string, string>)) {
    attributes[`data-track-${snakeToKebab(key)}`] = value;
  }

  return attributes;
};
