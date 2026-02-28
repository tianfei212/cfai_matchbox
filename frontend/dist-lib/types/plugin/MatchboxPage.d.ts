import type { Shot, Version } from '../types';
import { type Dictionary, type Language } from '../i18n/i18n';
export type MatchboxPageProps = {
    apiBaseUrl?: string;
    initialShot?: Shot | null;
    projectCode?: string;
    totalFrames?: number;
    fetchShot?: () => Promise<Shot>;
    persistVersionUpdate?: (versionId: string, updates: Partial<Version>) => Promise<void> | void;
    lang?: Language;
    i18nJson?: unknown;
    i18nModuleName?: string;
    i18nResources?: Partial<Record<Language, Dictionary>>;
    useRuntimeConfig?: boolean;
};
export declare function MatchboxPage({ apiBaseUrl, initialShot, projectCode, totalFrames, fetchShot, persistVersionUpdate, lang, i18nJson, i18nModuleName, i18nResources, useRuntimeConfig, }: MatchboxPageProps): any;
