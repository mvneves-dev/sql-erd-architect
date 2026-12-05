import { useEffect, useState } from 'react';
import { AppState, Diagram, id, newEntity } from './types';
import { persist, restore, STORAGE_KEY } from './storage';
const createDiagram=(name='Meu diagrama'):Diagram=>({id:id(),name,entities:[newEntity('users',140,120)],relations:[],updatedAt:new Date().toISOString()});
const initial:AppState=restore()??{diagrams:[createDiagram()],activeId:'',dialect:'PostgreSQL'};
if(!initial.diagrams.length) initial.diagrams=[createDiagram()];
if(!initial.activeId||!initial.diagrams.some(d=>d.id===initial.activeId)) initial.activeId=initial.diagrams[0].id;
export function useWorkspace(){const [state,setState]=useState<AppState>(initial);useEffect(()=>{persist(state)},[state]);useEffect(()=>{const onStorage=(e:StorageEvent)=>{if(e.key===STORAGE_KEY&&e.newValue){try{setState(JSON.parse(e.newValue) as AppState)}catch{/* ignore invalid external value */}}};window.addEventListener('storage',onStorage);return()=>window.removeEventListener('storage',onStorage)},[]);const active=state.diagrams.find(d=>d.id===state.activeId)??state.diagrams[0];const update=(fn:(d:Diagram)=>Diagram)=>setState(s=>({...s,diagrams:s.diagrams.map(d=>d.id===s.activeId?{...fn(d),updatedAt:new Date().toISOString()}:d)}));return {state,setState,active,update};}
