import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';

export type Language = 'en' | 'zh-CN';

export type Dictionary = Record<string, string>;

const dictionaries: Record<Language, Dictionary> = {
  en: {
    'app.initializing': 'Initializing Matchbox...',
    'header.project': 'Project:',
    'header.shot': 'Shot:',
    'header.searchPlaceholder': 'Search shots...',
    'header.reportExport': 'Report Export',
    'header.backToReview': 'Back',
    'footer.serverConnected': 'Server Connected',
    'footer.cache': 'Cache: {used} / {total}',
    'footer.user': 'User: {user}',
    'player.reference': 'REFERENCE (A)',
    'player.comparison': 'COMPARISON (B)',
    'player.overlay': 'OVERLAY (DIFF)',
    'player.loadingMedia': 'Loading Media...',
    'player.syncing': 'Syncing...',
    'player.hint.drawAnnotation': 'Hold Shift + Left mouse and drag to annotate',
    'player.resetLayout': 'Reset Layout',
    'player.addAnnotation': 'Add Annotation',
    'annotation.new': 'NEW ANNOTATION',
    'annotation.placeholder': 'Enter label (e.g. Artifact, Color Shift...)',
    'annotation.cancel': 'CANCEL',
    'annotation.save': 'SAVE ANNOTATION',
    'sidebar.history': 'History',
    'sidebar.aiDiffs': 'AI DIFFS',
    'sidebar.qcA': 'QC A',
    'sidebar.qcB': 'QC B',
    'qc.empty': 'No annotations',
    'qc.items': '{count} items',
    'qc.frame': 'frame',
    'qc.manual': 'MANUAL',
    'aiDiffs.empty': 'No AI diffs or manual annotations',
    'report.title': 'Audit Report Export',
    'report.exportCsv': 'Export CSV',
    'report.section.all': 'Full Report Export',
    'report.section.all.desc': 'Export all parts (compare analysis + QC A + QC B).',
    'report.section.compare': 'Compare Analysis',
    'report.section.compare.desc': 'AI diffs between Reference (A) and Comparison (B).',
    'report.section.qcA': 'Reference QC',
    'report.section.qcA.desc': 'Annotations on Reference (A).',
    'report.section.qcB': 'Comparison QC',
    'report.section.qcB.desc': 'Annotations on Comparison (B).',
    'report.table.timecode': 'Timecode',
    'report.table.frame': 'Frame',
    'report.table.issueNo': 'Issue No.',
    'report.table.description': 'Description',
    'report.empty': 'Select items above to generate audit tables.',
    'report.items': '{count} items',
    'report.noData': 'No data',
    'report.csv.section': 'Section',
    'report.fallback.emptyDescription': '(empty)',
  },
  'zh-CN': {
    'app.initializing': '正在初始化 Matchbox…',
    'header.project': '项目：',
    'header.shot': '镜头：',
    'header.searchPlaceholder': '搜索镜头…',
    'header.reportExport': '报告导出',
    'header.backToReview': '返回播放页',
    'footer.serverConnected': '服务器已连接',
    'footer.cache': '缓存：{used} / {total}',
    'footer.user': '用户：{user}',
    'player.reference': '参考 (A)',
    'player.comparison': '对比 (B)',
    'player.overlay': '叠加 (差异)',
    'player.loadingMedia': '正在加载媒体…',
    'player.syncing': '同步中…',
    'player.hint.drawAnnotation': '按住 Shift + 左键拖拽添加标注',
    'player.resetLayout': '重置布局',
    'player.addAnnotation': '添加标注',
    'annotation.new': '新建标注',
    'annotation.placeholder': '输入标签（例如：瑕疵、色偏…）',
    'annotation.cancel': '取消',
    'annotation.save': '保存标注',
    'sidebar.history': '影片池',
    'sidebar.aiDiffs': '审核差异',
    'sidebar.qcA': '参考审核',
    'sidebar.qcB': '对比审核',
    'qc.empty': '暂无标注',
    'qc.items': '{count} 项',
    'qc.frame': '帧',
    'qc.manual': '手动',
    'aiDiffs.empty': '暂无 AI 差异或人工标注',
    'report.title': '审核报告导出',
    'report.exportCsv': '导出 CSV',
    'report.section.all': '全部报告导出',
    'report.section.all.desc': '导出全部审核内容（对比分析 + 参考片审核 + 对比片审核）。',
    'report.section.compare': '影片对比分析',
    'report.section.compare.desc': '参考片 (A) 与对比片 (B) 的 AI 差异。',
    'report.section.qcA': '参考片内容审核',
    'report.section.qcA.desc': '参考片 (A) 的标注/审核项。',
    'report.section.qcB': '对比片内容审核',
    'report.section.qcB.desc': '对比片 (B) 的标注/审核项。',
    'report.table.timecode': '时间码',
    'report.table.frame': '帧数',
    'report.table.issueNo': '问题编号',
    'report.table.description': '问题说明',
    'report.empty': '请在上方选择需要生成的审核内容。',
    'report.items': '{count} 项',
    'report.noData': '暂无数据',
    'report.csv.section': '部分',
    'report.fallback.emptyDescription': '（无说明）',
  },
};

function interpolate(template: string, vars?: Record<string, string | number>) {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? `{${k}}`).toString());
}

const STORAGE_KEY = 'matchbox.lang';

type I18nContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function flattenToDotDict(input: unknown, prefix = ''): Dictionary {
  if (!isPlainObject(input)) return {};
  const out: Dictionary = {};
  for (const [k, v] of Object.entries(input)) {
    const nextKey = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') out[nextKey] = v;
    else if (isPlainObject(v)) Object.assign(out, flattenToDotDict(v, nextKey));
  }
  return out;
}

function pickModuleLangDict(externalJson: unknown, moduleName: string | undefined, lang: Language): Dictionary | null {
  if (!moduleName) return null;
  if (!isPlainObject(externalJson)) return null;
  const mod = externalJson[moduleName];
  if (!mod) return null;
  if (isPlainObject(mod) && (mod.en || mod['zh-CN'])) {
    const block = (mod as Record<string, unknown>)[lang];
    if (!block) return null;
    return flattenToDotDict(block);
  }
  return null;
}

export function I18nProvider({
  children,
  initialLanguage,
  language: controlledLanguage,
  moduleName,
  externalJson,
  resources,
  persistLanguage = true,
}: {
  children: React.ReactNode;
  initialLanguage?: Language;
  language?: Language;
  moduleName?: string;
  externalJson?: unknown;
  resources?: Partial<Record<Language, Dictionary>>;
  persistLanguage?: boolean;
}) {
  const storageKey = moduleName ? `${STORAGE_KEY}.${moduleName}` : STORAGE_KEY;

  const [languageState, setLanguageState] = useState<Language>(() => {
    if (initialLanguage) return initialLanguage;
    if (!persistLanguage) {
      const nav = (navigator.language || '').toLowerCase();
      return nav.startsWith('zh') ? 'zh-CN' : 'en';
    }
    const fromStorage = localStorage.getItem(storageKey);
    if (fromStorage === 'en' || fromStorage === 'zh-CN') return fromStorage;
    const nav = (navigator.language || '').toLowerCase();
    return nav.startsWith('zh') ? 'zh-CN' : 'en';
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    if (persistLanguage) localStorage.setItem(storageKey, lang);
  }, [persistLanguage, storageKey]);

  const language = controlledLanguage ?? languageState;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      const moduleDict = pickModuleLangDict(externalJson, moduleName, language);
      const merged = {
        ...(dictionaries.en ?? {}),
        ...(dictionaries[language] ?? {}),
        ...(resources?.en ?? {}),
        ...(resources?.[language] ?? {}),
        ...(moduleName ? (pickModuleLangDict(externalJson, moduleName, 'en') ?? {}) : {}),
        ...(moduleDict ?? {}),
      };
      return interpolate(merged[key] ?? key, vars);
    },
    [externalJson, language, moduleName, resources],
  );

  const value = useMemo<I18nContextValue>(() => ({language, setLanguage, t}), [language, setLanguage, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}

export function useT() {
  return useI18n().t;
}
