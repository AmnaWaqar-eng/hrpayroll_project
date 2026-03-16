import { ReactNode } from 'react';

interface Column {
  header: string;
  accessor: string;
  cell?: (value: any, row: any) => ReactNode;
}

interface TableProps {
  columns: Column[];
  data: any[];
  onRowClick?: (row: any) => void;
}

export function Table({ columns, data, onRowClick }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-[#f3f3f5] border-b border-[rgba(0,0,0,0.1)]">
            {columns.map((column, index) => (
              <th
                key={`header-${column.accessor}-${index}`}
                className="text-left px-4 py-3.5 text-xs leading-3 text-[#62748e] font-medium uppercase tracking-wider"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="text-center py-12 text-[#62748e]">
                <div className="flex flex-col items-center gap-2">
                  <svg className="w-12 h-12 text-[#e2e8f0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                  <p className="text-sm font-medium text-[#62748e]">No data available</p>
                </div>
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr
                key={row.id || `row-${rowIndex}`}
                onClick={() => onRowClick?.(row)}
                className={`border-b border-[rgba(0,0,0,0.05)] transition-colors ${
                  onRowClick ? 'cursor-pointer hover:bg-[#eff6ff]' : ''
                }`}
              >
                {columns.map((column, colIndex) => (
                  <td key={`cell-${column.accessor}-${rowIndex}-${colIndex}`} className="px-4 py-3.5 text-sm text-[#0f172b]">
                    {column.cell
                      ? column.cell(row[column.accessor], row)
                      : row[column.accessor]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
