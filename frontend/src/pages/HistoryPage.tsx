import { useAppStore } from '../store';

export function HistoryPage() {
  const history = useAppStore((s) => s.history);
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-card">
      <div className="text-sm font-semibold text-ink-800">执行历史</div>
      <div className="mt-3 divide-y divide-gray-100 text-sm">
        {history.map((h) => (
          <div key={h.id} className="py-2">
            <div className="font-mono text-xs text-ink-900">{h.sql}</div>
            <div className="text-xs text-gray-500">{new Date(h.createdAt).toLocaleString()}</div>
          </div>
        ))}
        {history.length === 0 && <div className="text-xs text-gray-400">暂无历史</div>}
      </div>
    </div>
  );
}
