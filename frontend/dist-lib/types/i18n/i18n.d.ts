import React from 'react';
export type Language = 'en' | 'zh-CN';
export type Dictionary = Record<string, string>;
export declare function I18nProvider({ children, initialLanguage, language: controlledLanguage, moduleName, externalJson, resources, persistLanguage, }: {
    children: React.ReactNode;
    initialLanguage?: Language;
    language?: Language;
    moduleName?: string;
    externalJson?: unknown;
    resources?: Partial<Record<Language, Dictionary>>;
    persistLanguage?: boolean;
}): any;
export declare function useI18n(): any;
export declare function useT(): any;
