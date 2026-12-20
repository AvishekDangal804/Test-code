import { ReactNode } from "react";

/** Labelled empty state used wherever verified data has not been supplied yet. */
export function PendingData({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-grey-200 bg-grey-50 px-5 py-6 text-sm text-grey-600">
      <span className="pending">{children}</span>
    </div>
  );
}

export type Column<Row> = {
  key: keyof Row & string;
  label: string;
  numeric?: boolean;
};

/**
 * Structured table for sizes and specifications. Columns that are empty for
 * every row are dropped so partial data never shows a column of dashes.
 */
export default function SpecTable<Row extends Record<string, string | undefined>>({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: Column<Row>[];
  rows: Row[];
}) {
  const visible = columns.filter((col) => rows.some((row) => row[col.key]));

  return (
    <div className="overflow-x-auto rounded-lg border border-grey-200">
      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-grey-50">
          <tr>
            {visible.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={`px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-grey-600 ${
                  col.numeric ? "text-right" : ""
                }`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-grey-200">
              {visible.map((col, c) => {
                const Cell = c === 0 ? "th" : "td";
                return (
                  <Cell
                    key={col.key}
                    scope={c === 0 ? "row" : undefined}
                    className={`px-5 py-3.5 ${c === 0 ? "font-semibold text-ink" : "text-grey-600"} ${
                      col.numeric ? "text-right tabular-nums" : ""
                    }`}
                  >
                    {row[col.key] ?? "—"}
                  </Cell>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Two-column label / value list for technical specifications. */
export function SpecList({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="divide-y divide-grey-200 rounded-lg border border-grey-200">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-2 gap-4 px-5 py-3.5 text-sm">
          <dt className="text-grey-600">{row.label}</dt>
          <dd className="text-right font-semibold text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
