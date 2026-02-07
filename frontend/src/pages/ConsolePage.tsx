import { useState } from 'react';
import { PlayIcon, StopIcon, ClockIcon, DocumentMagnifyingGlassIcon, ShieldExclamationIcon } from '@heroicons/react/24/outline';
import { useAppStore } from '../store';
import { runQuery, explainSql, optimizeSql } from '../services/api';
import { ResultTable } from '../ui/ResultTable';

export function ConsolePage() {
  const activeConnectionId = useAppStore((s) => s.activeConnectionId);
  const activeConnection = useAppStore((s) => s.connections.find((c) => c.id === s.activeConnectionId));
  const addHistory = useAppStore((s) => s.addHistory);
  const [sql, setSql] = useState('select 1 as result;');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleRun = async () => {
    if (!activeConnectionId || !activeConnection) return;
    try {
      setLoading(true);
      const data = await runQuery(activeConnectionId, sql, undefined, activeConnection);
      setResult(data);
      addHistory({ sql, connectionId: activeConnectionId });
    } catch (e: any) {
      setMessage(e?.message || '执行失败');
    } finally {
      setLoading(false);
    }
  };

  const handleExplain = async () => {
    const data = await explainSql(sql);
    setMessage(data.explanation);
  };

  const handleOptimize = async () => {
    const data = await optimizeSql(sql);
    setMessage(data.suggestion);
  };

  return (
    <div className="flex h-full gap-4">
      <div className="flex w-2/3 flex-col rounded-xl border border-gray-200 bg-white shadow-card">
        <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-ink-700">
            <ClockIcon className="h-4 w-4" /> SQL 控制台
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExplain}
              className="rounded-md border border-gray-200 px-3 py-1 text-sm text-ink-700 hover:border-accent-400"
            >
              <DocumentMagnifyingGlassIcon className="mr-1 inline h-4 w-4" />解释
            </button>
            <button
              onClick={handleOptimize}
              className="rounded-md border border-gray-200 px-3 py-1 text-sm text-ink-700 hover:border-accent-400"
            >
              <ShieldExclamationIcon className="mr-1 inline h-4 w-4" />优化
            </button>
            <button
              onClick={handleRun}
              disabled={!activeConnectionId || loading}
              className="inline-flex items-center gap-1 rounded-md bg-accent-500 px-3 py-1 text-sm font-semibold text-white hover:bg-accent-400 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {loading ? <StopIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}执行
            </button>
          </div>
        </div>
        <textarea
          className="h-52 w-full resize-none border-b border-gray-100 px-4 py-3 font-mono text-sm focus:outline-none"
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          spellCheck={false}
          placeholder="在此输入 SQL，或用上方 AI 输入栏生成"
        />
        <div className="flex-1 overflow-auto px-4 py-3">
          {result ? <ResultTable result={result} /> : <EmptyState />}
        </div>
      </div>
      <div className="flex w-1/3 flex-col gap-4">
        <MessagePanel message={message} onClear={() => setMessage(null)} />
        <HistoryPanel setSql={setSql} />
      </div>
    </div>
  );
}

function MessagePanel({ message, onClear }: { message: string | null; onClear: () => void }) {
  if (!message) return null;
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-3 shadow-card">
      <div className="flex items-center justify-between text-sm font-semibold text-ink-800">AI / 系统提示</div>
      <p className="mt-2 whitespace-pre-wrap text-sm text-ink-700">{message}</p>
      <button onClick={onClear} className="mt-2 text-xs text-accent-500">清除</button>
    </div>
  );
}

function HistoryPanel({ setSql }: { setSql: (sql: string) => void }) {
  const history = useAppStore((s) => s.history);
  return (
    <div className="flex-1 rounded-xl border border-gray-200 bg-white p-3 shadow-card">
      <div className="text-sm font-semibold text-ink-800">历史记录</div>
      <div className="mt-2 space-y-2 overflow-auto">
        {history.map((h) => (
          <button
            key={h.id}
            onClick={() => setSql(h.sql)}
            className="block w-full rounded-md border border-gray-100 bg-gray-50 px-3 py-2 text-left text-xs text-ink-700 hover:border-accent-400"
          >
            <div className="font-mono text-[11px] leading-snug">{h.sql}</div>
            <div className="mt-1 text-[10px] text-gray-400">{new Date(h.createdAt).toLocaleString()}</div>
          </button>
        ))}
        {history.length === 0 && <div className="text-xs text-gray-400">暂无历史</div>}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center text-sm text-gray-400">
      执行结果将显示在这里
    </div>
  );
}
