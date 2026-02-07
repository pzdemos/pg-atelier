import { useEffect } from 'react';
import { fetchSchema } from '../services/api';
import { useAppStore } from '../store';

export function ObjectsPage() {
  const activeConnectionId = useAppStore((s) => s.activeConnectionId);
  const activeConnection = useAppStore((s) => s.connections.find((c) => c.id === s.activeConnectionId));
  const schemaTree = useAppStore((s) => s.schemaTree);
  const setSchemaTree = useAppStore((s) => s.setSchemaTree);

  useEffect(() => {
    const load = async () => {
      if (!activeConnectionId || !activeConnection) return;
      const tree = await fetchSchema(activeConnectionId, activeConnection);
      setSchemaTree(tree);
    };
    load();
  }, [activeConnectionId, activeConnection, setSchemaTree]);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-card">
      <div className="text-sm font-semibold text-ink-800">数据库对象</div>
      <div className="mt-3 space-y-2 text-sm">
        {schemaTree.map((node) => (
          <SchemaNode key={node.name} node={node} depth={0} />
        ))}
        {schemaTree.length === 0 && <div className="text-xs text-gray-400">未加载对象（请选择连接）</div>}
      </div>
    </div>
  );
}

function SchemaNode({ node, depth }: { node: any; depth: number }) {
  return (
    <div className="rounded-md border border-gray-100 bg-gray-50 p-2">
      <div className="text-ink-800" style={{ paddingLeft: depth * 12 }}>
        {node.schema ? `${node.schema}.` : ''}
        {node.name} <span className="text-xs text-gray-500">{node.type}</span>
      </div>
      {node.children?.length ? (
        <div className="mt-1 space-y-1">
          {node.children.map((child: any) => (
            <SchemaNode key={child.name} node={child} depth={depth + 1} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
