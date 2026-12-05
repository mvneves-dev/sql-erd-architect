export type DataType = 'INT'|'BIGINT'|'UUID'|'VARCHAR'|'TEXT'|'BOOLEAN'|'DECIMAL'|'TIMESTAMP'|'JSONB';
export type Dialect = 'PostgreSQL'|'MySQL'|'SQLite';
export type RelationKind = '1:1'|'1:N'|'N:M';
export type ReferentialAction = 'CASCADE'|'SET NULL'|'RESTRICT';
export interface Column { id: string; name: string; type: DataType; primaryKey: boolean; notNull: boolean; unique: boolean; defaultValue: string; }
export interface Entity { id: string; name: string; color: string; group: string; x: number; y: number; columns: Column[]; }
export interface Relation { id: string; fromEntity: string; fromColumn: string; toEntity: string; toColumn: string; kind: RelationKind; onDelete: ReferentialAction; }
export interface Diagram { id: string; name: string; entities: Entity[]; relations: Relation[]; updatedAt: string; }
export interface AppState { diagrams: Diagram[]; activeId: string; dialect: Dialect; }
export const DATA_TYPES: DataType[] = ['INT','BIGINT','UUID','VARCHAR','TEXT','BOOLEAN','DECIMAL','TIMESTAMP','JSONB'];
export const id = () => crypto.randomUUID();
export const newColumn = (name='id', type: DataType='INT'): Column => ({ id:id(), name, type, primaryKey:false, notNull:false, unique:false, defaultValue:'' });
export const newEntity = (name='nova_tabela', x=100, y=100): Entity => ({ id:id(), name, color:'#3b82f6', group:'', x, y, columns:[{...newColumn(),primaryKey:true,notNull:true}] });
