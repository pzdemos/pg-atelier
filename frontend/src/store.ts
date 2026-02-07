import { create } from 'zustand';
import { Connection, QueryHistoryItem, SchemaNode } from './types';
import { nanoid } from './utils/id';

const defaultConnection: Connection = {
  id: 'default-neon',
  name: 'Neon Demo',
  host: 'ep-quiet-violet-adn88863-pooler.c-2.us-east-1.aws.neon.tech',
  port: 5432,
  user: 'neondb_owner',
  password: 'npg_WNO6C1LafViH',
  database: 'neondb',
  readonly: false,
};

export type AppState = {
  connections: Connection[];
  activeConnectionId?: string;
  schemaTree: SchemaNode[];
  history: QueryHistoryItem[];
  setConnections: (connections: Connection[]) => void;
  addConnection: (payload: Omit<Connection, 'id'>) => string;
  setActiveConnection: (id: string) => void;
  setSchemaTree: (tree: SchemaNode[]) => void;
  addHistory: (item: Omit<QueryHistoryItem, 'id' | 'createdAt'>) => void;
};

export const useAppStore = create<AppState>((set) => ({
  connections: [defaultConnection],
  activeConnectionId: defaultConnection.id,
  schemaTree: [],
  history: [],
  setConnections: (connections) => set({ connections }),
  addConnection: (payload) => {
    const id = nanoid();
    set((state) => ({
      connections: [...state.connections, { ...payload, id }],
    }));
    return id;
  },
  setActiveConnection: (id) => set({ activeConnectionId: id }),
  setSchemaTree: (tree) => set({ schemaTree: tree }),
  addHistory: (item) =>
    set((state) => ({
      history: [
        {
          ...item,
          id: nanoid(),
          createdAt: new Date().toISOString(),
        },
        ...state.history,
      ],
    })),
}));
