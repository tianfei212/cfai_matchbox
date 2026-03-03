import React, {useMemo, useState} from 'react';
import {Download, FileText} from 'lucide-react';
import type {Difference, Version} from '../../types';
import {formatTimecode} from '../../utils/formatters';
import {useT} from '../../i18n/i18n';

type ReportSectionId = 'all' | 'compare' | 'qcA' | 'qcB';
type ReportSectionSet = Set<ReportSectionId>;

type ReportRow = {
  timecode: string;
  frame: number;
  issueNo: string;
  description: string;
};

const SECTION_ORDER: ReportSectionId[] = ['all', 'compare', 'qcA', 'qcB'];

function escapeCsvCell(value: string) {
  if (/[",\n]/.test(value)) return `"${value.replaceAll('"', '""')}"`;
  return value;
}

function downloadTextFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], {type: mime});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function ReportExportPage({
  projectCode,
  shotCode,
  differences,
  versionA,
  versionB,
}: {
  projectCode: string;
  shotCode: string;
  differences: Difference[];
  versionA: Version;
  versionB: Version;
}) {
  const t = useT();
  const [selectedSections, setSelectedSections] = useState<ReportSectionSet>(() => new Set(['all' as ReportSectionId]));

  const sectionMeta = useMemo(() => {
    return {
      all: {label: t('report.section.all'), description: t('report.section.all.desc')},
      compare: {label: t('report.section.compare'), description: t('report.section.compare.desc')},
      qcA: {label: t('report.section.qcA'), description: t('report.section.qcA.desc')},
      qcB: {label: t('report.section.qcB'), description: t('report.section.qcB.desc')},
    } satisfies Record<ReportSectionId, {label: string; description: string}>;
  }, [t]);

  const compareRows = useMemo<ReportRow[]>(() => {
    const sorted = [...differences].sort((a, b) => a.frame - b.frame);
    return sorted.map((d, idx) => ({
      timecode: formatTimecode(d.frame),
      frame: d.frame,
      issueNo: `C-${idx + 1}`,
      description: d.description || t('report.fallback.emptyDescription'),
    }));
  }, [differences, t]);

  const qcARows = useMemo<ReportRow[]>(() => {
    const items = [...(versionA.annotations ?? [])].sort((a, b) => a.frame - b.frame);
    return items.map((a, idx) => ({
      timecode: formatTimecode(a.frame),
      frame: a.frame,
      issueNo: `A-${idx + 1}`,
      description: a.label || t('report.fallback.emptyDescription'),
    }));
  }, [t, versionA.annotations]);

  const qcBRows = useMemo<ReportRow[]>(() => {
    const items = [...(versionB.annotations ?? [])].sort((a, b) => a.frame - b.frame);
    return items.map((a, idx) => ({
      timecode: formatTimecode(a.frame),
      frame: a.frame,
      issueNo: `B-${idx + 1}`,
      description: a.label || t('report.fallback.emptyDescription'),
    }));
  }, [t, versionB.annotations]);

  const tableBlocks = useMemo(() => {
    const blocks: Array<{title: string; rows: ReportRow[]}> = [];
    const has = (id: ReportSectionId) => selectedSections.has(id);

    for (const id of SECTION_ORDER) {
      if (!has(id)) continue;
      if (id === 'all') {
        blocks.push({title: sectionMeta.compare.label, rows: compareRows});
        blocks.push({title: sectionMeta.qcA.label, rows: qcARows});
        blocks.push({title: sectionMeta.qcB.label, rows: qcBRows});
      } else if (id === 'compare') {
        blocks.push({title: sectionMeta.compare.label, rows: compareRows});
      } else if (id === 'qcA') {
        blocks.push({title: sectionMeta.qcA.label, rows: qcARows});
      } else if (id === 'qcB') {
        blocks.push({title: sectionMeta.qcB.label, rows: qcBRows});
      }
    }

    return blocks;
  }, [compareRows, qcARows, qcBRows, sectionMeta, selectedSections]);

  const exportCsv = () => {
    const columns = [t('report.table.timecode'), t('report.table.frame'), t('report.table.issueNo'), t('report.table.description')];
    const lines: string[] = [];
    lines.push([t('report.csv.section'), ...columns].map(escapeCsvCell).join(','));

    for (const block of tableBlocks) {
      for (const row of block.rows) {
        const cells = [block.title, row.timecode, String(row.frame), row.issueNo, row.description].map(escapeCsvCell);
        lines.push(cells.join(','));
      }
    }

    const filename = `${projectCode}_${shotCode}_report.csv`;
    downloadTextFile(filename, lines.join('\n'), 'text/csv;charset=utf-8');
  };

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="flex-[2] min-h-[140px] border-b border-matchbox-border bg-matchbox-panel px-6 py-4">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-2">
            <FileText size={18} className="text-matchbox-text-dim" />
            <div className="text-sm font-semibold">{t('report.title')}</div>
            <div className="text-xs text-matchbox-text-dim font-mono">
              {t('header.project')}
              {projectCode} · {t('header.shot')}
              {shotCode}
            </div>
          </div>

          <button
            type="button"
            onClick={exportCsv}
            disabled={tableBlocks.length === 0 || tableBlocks.every((b) => b.rows.length === 0)}
            className="inline-flex items-center gap-2 px-3 py-2 rounded border border-matchbox-border bg-black/20 hover:bg-white/5 disabled:opacity-50 disabled:hover:bg-black/20 text-xs font-medium"
          >
            <Download size={14} className="text-matchbox-text-dim" />
            {t('report.exportCsv')}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {SECTION_ORDER.map((id) => {
            const checked = selectedSections.has(id);
            const meta = sectionMeta[id];
            return (
              <label
                key={id}
                className="flex items-start gap-3 p-3 rounded-lg border border-matchbox-border bg-black/10 hover:bg-white/5 transition-colors cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => {
                    setSelectedSections((prev) => {
                      const next = new Set(prev);
                      if (id === 'all') {
                        if (e.target.checked) return new Set(['all' as ReportSectionId]);
                        const fallback = new Set(prev);
                        fallback.delete('all');
                        if (fallback.size === 0) fallback.add('compare');
                        return fallback;
                      }

                      if (e.target.checked) next.add(id);
                      else next.delete(id);

                      if (next.size === 0) next.add('all');
                      if (next.size > 0 && next.has('all')) next.delete('all');
                      return next;
                    });
                  }}
                  className="mt-0.5 accent-matchbox-accent"
                />
                <div className="min-w-0">
                  <div className="text-xs font-semibold">{meta.label}</div>
                  <div className="text-[11px] text-matchbox-text-dim leading-snug">{meta.description}</div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      <div className="flex-[8] overflow-auto px-6 py-4 custom-scrollbar">
        {tableBlocks.length === 0 ? (
          <div className="text-sm text-matchbox-text-dim">{t('report.empty')}</div>
        ) : (
          <div className="flex flex-col gap-6">
            {tableBlocks.map((block) => (
              <section key={block.title} className="border border-matchbox-border rounded-xl overflow-hidden bg-matchbox-panel">
                <div className="px-4 py-3 border-b border-matchbox-border flex items-center justify-between">
                  <div className="text-xs font-bold uppercase tracking-widest text-matchbox-text">{block.title}</div>
                  <div className="text-[11px] text-matchbox-text-dim">{t('report.items', {count: block.rows.length})}</div>
                </div>

                <div className="overflow-auto">
                  <table className="min-w-full text-xs">
                    <thead className="bg-black/20 text-matchbox-text-dim">
                      <tr>
                        <th className="text-left font-semibold px-3 py-2 whitespace-nowrap">{t('report.table.timecode')}</th>
                        <th className="text-left font-semibold px-3 py-2 whitespace-nowrap">{t('report.table.frame')}</th>
                        <th className="text-left font-semibold px-3 py-2 whitespace-nowrap">{t('report.table.issueNo')}</th>
                        <th className="text-left font-semibold px-3 py-2">{t('report.table.description')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-3 py-4 text-matchbox-text-dim">
                            {t('report.noData')}
                          </td>
                        </tr>
                      ) : (
                        block.rows.map((row) => (
                          <tr key={`${block.title}_${row.issueNo}`} className="border-t border-matchbox-border/60 hover:bg-white/5">
                            <td className="px-3 py-2 font-mono whitespace-nowrap">{row.timecode}</td>
                            <td className="px-3 py-2 font-mono whitespace-nowrap">{row.frame}</td>
                            <td className="px-3 py-2 font-mono whitespace-nowrap">{row.issueNo}</td>
                            <td className="px-3 py-2">{row.description}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
