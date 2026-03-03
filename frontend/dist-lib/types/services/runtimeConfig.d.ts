import type { Dictionary, Language } from '../i18n/i18n';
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
export declare function getMatchboxRuntimeConfig(): MatchboxRuntimeConfig;
export declare function setMatchboxRuntimeConfig(next: MatchboxRuntimeConfig): void;
export declare function subscribeMatchboxRuntimeConfig(fn: (cfg: MatchboxRuntimeConfig) => void): () => void;
