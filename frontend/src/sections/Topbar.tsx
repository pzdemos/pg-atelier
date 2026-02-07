import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { AIInput } from '../ui/AIInput';
import { ConnectionSelector } from '../ui/ConnectionSelector';

export function Topbar() {
  const navigate = useNavigate();
  const activeConnectionId = useAppStore((s) => s.activeConnectionId);
  const [aiLoading, setAiLoading] = useState(false);

  return (
    <header className="flex items-center gap-4 border-b border-gray-200 bg-white/90 px-6 py-3 backdrop-blur">
      <ConnectionSelector onCreate={() => navigate('/connections')} />
      <AIInput loading={aiLoading} setLoading={setAiLoading} disabled={!activeConnectionId} />
    </header>
  );
}
