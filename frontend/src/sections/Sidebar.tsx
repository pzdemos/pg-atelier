import { NavLink } from 'react-router-dom';
import { useAppStore } from '../store';
import { clsx } from 'clsx';

const navItems = [
  { to: '/', label: '控制台' },
  { to: '/connections', label: '连接' },
  { to: '/objects', label: '对象' },
  { to: '/history', label: '历史' },
];

export function Sidebar() {
  const { connections, activeConnectionId } = useAppStore();
  const activeName = connections.find((c) => c.id === activeConnectionId)?.name;

  return (
    <aside className="flex w-60 flex-col border-r border-gray-200 bg-white shadow-subtle">
      <div className="px-4 py-4">
        <div className="text-xs uppercase tracking-wide text-gray-400">连接</div>
        <div className="mt-1 text-sm font-semibold text-ink-900 line-clamp-2">{activeName || '未选择'}</div>
      </div>
      <nav className="flex-1 space-y-1 px-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              clsx(
                'flex items-center rounded-md px-3 py-2 text-sm font-medium text-ink-700 hover:bg-gray-100',
                isActive && 'bg-gray-100 text-ink-900'
              )
            }
            end={item.to === '/'}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
