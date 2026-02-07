import { FormEvent, useState } from 'react';
import { useAppStore } from '../store';
import { testConnection } from '../services/api';

const DEFAULT_FORM = {
  name: 'Neon Demo',
  host: 'ep-quiet-violet-adn88863-pooler.c-2.us-east-1.aws.neon.tech',
  port: 5432,
  user: 'neondb_owner',
  password: 'npg_WNO6C1LafViH',
  database: 'neondb',
  readonly: false,
};

export function ConnectionsPage() {
  const addConnection = useAppStore((s) => s.addConnection);
  const setActive = useAppStore((s) => s.setActiveConnection);
  const connections = useAppStore((s) => s.connections);
  const [form, setForm] = useState({ ...DEFAULT_FORM });
  const [testing, setTesting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleTest = async () => {
    setTesting(true);
    try {
      const res = await testConnection(form);
      setMessage(res.ok ? '连接成功' : '连接失败');
    } catch (e: any) {
      setMessage(e?.message || '连接失败');
    } finally {
      setTesting(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const id = addConnection({ ...form, port: Number(form.port) });
    setActive(id);
    setMessage('已保存本地配置（示例，需后端持久化）');
  };

  return (
    <div className="grid grid-cols-3 gap-6">
      <form onSubmit={handleSubmit} className="col-span-2 rounded-xl border border-gray-200 bg-white p-6 shadow-card">
        <div className="text-lg font-semibold text-ink-900">连接信息</div>
        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          {['name', 'host', 'user', 'password', 'database'].map((field) => (
            <label key={field} className="flex flex-col gap-1 text-ink-700">
              {field.toUpperCase()}
              <input
                required
                type={field === 'password' ? 'password' : 'text'}
                value={(form as any)[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="rounded-md border border-gray-200 px-3 py-2 shadow-subtle focus:border-accent-400 focus:outline-none"
              />
            </label>
          ))}
          <label className="flex flex-col gap-1 text-ink-700">
            PORT
            <input
              type="number"
              value={form.port}
              onChange={(e) => setForm({ ...form, port: Number(e.target.value) })}
              className="rounded-md border border-gray-200 px-3 py-2 shadow-subtle focus:border-accent-400 focus:outline-none"
            />
          </label>
          <label className="mt-6 inline-flex items-center gap-2 text-sm text-ink-700">
            <input
              type="checkbox"
              checked={form.readonly}
              onChange={(e) => setForm({ ...form, readonly: e.target.checked })}
            />
            只读模式
          </label>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={handleTest}
            disabled={testing}
            className="rounded-md border border-gray-200 px-4 py-2 text-sm text-ink-800 hover:border-accent-400"
          >
            测试连接
          </button>
          <button
            type="submit"
            className="rounded-md bg-accent-500 px-4 py-2 text-sm font-semibold text-white hover:bg-accent-400"
          >
            保存
          </button>
          {message && <span className="text-xs text-gray-500">{message}</span>}
        </div>
      </form>
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-card">
        <div className="text-sm font-semibold text-ink-800">已保存连接</div>
        <div className="mt-3 space-y-2">
          {connections.map((c) => (
            <div key={c.id} className="rounded-md border border-gray-100 bg-gray-50 p-3 text-xs">
              <div className="font-semibold text-ink-900">{c.name}</div>
              <div className="text-gray-500">{c.user}@{c.host}:{c.port} / {c.database}</div>
              <div className="text-gray-400">{c.readonly ? '只读' : '可写'}</div>
            </div>
          ))}
          {connections.length === 0 && <div className="text-xs text-gray-400">暂无</div>}
        </div>
      </div>
    </div>
  );
}
