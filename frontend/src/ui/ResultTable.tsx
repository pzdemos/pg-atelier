import { QueryResult } from '../types';

export function ResultTable({ result }: { result: QueryResult }) {
  const { columns, rows, timeMs } = result;
  return (
    <div className="overflow-auto rounded-md border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((c) => (
              <th key={c} className="px-3 py-2 text-left font-semibold text-ink-700">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {rows.map((row, idx) => (
            <tr key={idx} className="hover:bg-gray-50">
              {columns.map((c) => (
                <td key={c} className="px-3 py-2 font-mono text-xs text-ink-800">
                  {String(row[c] ?? '')}
                </td>
              ))}
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="px-3 py-6 text-center text-gray-400">
                无数据
              </td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="border-t border-gray-100 px-3 py-2 text-xs text-gray-400">耗时：{timeMs ?? '-'} ms</div>
    </div>
  );
}
