import type {Dictionary, Language} from '../i18n/i18n';

export type MatchboxPlayerBorderColors = {
  a?: string;
  b?: string;
  c?: string;
};

export type MatchboxRuntimeConfig = {
  lang?: Language;
  i18nJson?: unknown;
  i18nModuleName?: string;
  i18nResources?: Partial<Record<Language, Dictionary>>;
  playerBorderColors?: MatchboxPlayerBorderColors;
};

let config: MatchboxRuntimeConfig = {};
const listeners = new Set<(cfg: MatchboxRuntimeConfig) => void>();

export function getMatchboxRuntimeConfig() {
  return config;
}

export function setMatchboxRuntimeConfig(next: MatchboxRuntimeConfig) {
  config = {...config, ...next};
  for (const fn of listeners) fn(config);
}

export function subscribeMatchboxRuntimeConfig(fn: (cfg: MatchboxRuntimeConfig) => void) {
  listeners.add(fn);
  fn(config);
  return () => {
    listeners.delete(fn);
  };
}
