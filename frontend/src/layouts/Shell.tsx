import { ReactNode } from 'react';
import { Sidebar } from '../sections/Sidebar';
import { Topbar } from '../sections/Topbar';

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Topbar />
        <main className="flex-1 overflow-hidden px-6 pb-6 pt-4">{children}</main>
      </div>
    </div>
  );
}
