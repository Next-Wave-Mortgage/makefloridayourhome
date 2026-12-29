import type { ReactNode } from "react";

interface DataTableProps {
  headers: string[];
  rows: ReactNode[][];
  caption?: string;
  /** Fits short-cell tables on phones instead of scrolling sideways. */
  compact?: boolean;
}

export function DataTable({ headers, rows, caption, compact }: DataTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border-gray/60 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      <div className="overflow-x-auto">
        <table
          className={`w-full text-left sm:text-[15px] ${compact ? "text-[13px] sm:min-w-[480px]" : "min-w-[480px] text-[14px]"}`}
        >
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="bg-brand-green text-white">
              {headers.map((header, i) => (
                <th
                  key={header}
                  scope="col"
                  className={`${compact ? "px-2.5 py-3 text-[11px] sm:px-5 sm:py-4 sm:tracking-wider" : "px-5 py-4 text-[13px] tracking-wider"} font-bold uppercase sm:text-[14px] ${
                    i === 0 ? "border-l-[3px] border-l-brand-green" : ""
                  }`}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={`border-t border-border-gray/40 transition-colors hover:bg-green-tint/50 ${
                  rowIndex % 2 === 0 ? "bg-white" : "bg-green-tint/30"
                }`}
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`${compact ? "px-2.5 py-3 sm:px-5 sm:py-4" : "px-5 py-4"} text-dark-green/80 ${
                      cellIndex === 0
                        ? "border-l-[3px] border-l-brand-green/20 font-semibold text-dark-green"
                        : ""
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
