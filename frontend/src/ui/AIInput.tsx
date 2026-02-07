import { useState } from 'react';
import { SparklesIcon, ArrowRightCircleIcon } from '@heroicons/react/24/outline';
import { aiToSql } from '../services/api';
import { useAppStore } from '../store';

export function AIInput({ loading, setLoading, disabled }: { loading: boolean; setLoading: (v: boolean) => void; disabled?: boolean }) {
  const [prompt, setPrompt] = useState('');
  const addHistory = useAppStore((s) => s.addHistory);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    try {
      setLoading(true);
      const result = await aiToSql(prompt);
      addHistory({ sql: result.sql, connectionId: 'pending' });
      setPrompt(result.sql);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-w-[420px] flex-1 items-center rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-subtle">
      <SparklesIcon className="h-5 w-5 text-accent-500" />
      <input
        className="mx-3 flex-1 border-none bg-transparent text-sm outline-none placeholder:text-gray-400"
        placeholder="用中文描述查询：例“查一下最近 3 天注册的用户”"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        disabled={disabled}
      />
      <button
        onClick={handleGenerate}
        disabled={disabled || loading}
        className="inline-flex items-center gap-1 rounded-md bg-accent-500 px-3 py-1 text-sm font-semibold text-white hover:bg-accent-400 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        生成 SQL
        <ArrowRightCircleIcon className="h-4 w-4" />
      </button>
    </div>
  );
}
