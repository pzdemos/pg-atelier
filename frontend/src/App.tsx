import { Routes, Route } from 'react-router-dom';
import { Shell } from './layouts/Shell';
import { ConsolePage } from './pages/ConsolePage';
import { ConnectionsPage } from './pages/ConnectionsPage';
import { ObjectsPage } from './pages/ObjectsPage';
import { HistoryPage } from './pages/HistoryPage';

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<ConsolePage />} />
        <Route path="/connections" element={<ConnectionsPage />} />
        <Route path="/objects" element={<ObjectsPage />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
    </Shell>
  );
}
