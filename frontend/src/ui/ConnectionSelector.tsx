import { useAppStore } from '../store';
import { ChevronDownIcon, PlusIcon } from '@heroicons/react/24/outline';

export function ConnectionSelector({ onCreate }: { onCreate: () => void }) {
  const { connections, activeConnectionId, setActiveConnection } = useAppStore();

  return (
    <div className="flex items-center gap-2">
      <div className="text-xs uppercase tracking-wide text-gray-400">实例</div>
      <div className="relative">
        <select
          className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm shadow-subtle"
          value={activeConnectionId || ''}
          onChange={(e) => setActiveConnection(e.target.value)}
        >
          <option value="" disabled>
            选择连接
          </option>
          {connections.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.host}:{c.port})
            </option>
          ))}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute right-2 top-2 h-4 w-4 text-gray-400" />
      </div>
      <button
        type="button"
        onClick={onCreate}
        className="inline-flex items-center gap-1 rounded-md border border-dashed border-gray-300 px-2 py-1 text-xs text-ink-700 hover:border-accent-400"
      >
        <PlusIcon className="h-4 w-4" />新建
      </button>
    </div>
  );
}
