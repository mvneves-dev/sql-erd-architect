import { AppState, Diagram, Entity, Relation } from './types';
export const STORAGE_KEY='app:sql-erd-architect:state';
export function persist(state: AppState): void { localStorage.setItem(STORAGE_KEY,JSON.stringify(state)); }
export function restore(): AppState | null { try { const value=localStorage.getItem(STORAGE_KEY); return value ? JSON.parse(value) as AppState : null; } catch { return null; } }
export function parseSchema(text: string): Diagram {
 const raw=JSON.parse(text) as Partial<Diagram>;
 if (!raw || typeof raw.name!=='string' || !Array.isArray(raw.entities) || !Array.isArray(raw.relations)) throw new Error('JSON inválido: esperado um schema com name, entities e relations.');
 const entities=(raw.entities as Entity[]).map((e)=>{ if(!e.name || !Array.isArray(e.columns)) throw new Error('Cada tabela precisa de nome e lista de colunas.'); return e; });
 const entityIds=new Set(entities.map(e=>e.id));
 for(const r of raw.relations as Relation[]) if(!entityIds.has(r.fromEntity)||!entityIds.has(r.toEntity)) throw new Error('Relacionamento aponta para tabela inexistente.');
 return {...raw,id:crypto.randomUUID(),entities,relations:raw.relations as Relation[],updatedAt:new Date().toISOString()} as Diagram;
}
