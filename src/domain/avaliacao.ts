import type { Notas } from './types';
export const PESOS = { criatividade:0.25, clareza:0.25, relevancia:0.25, demonstracao:0.25 } as const;
export const CRITERIOS = [{key:'criatividade',label:'Criatividade e inovação',weight:'25%'},{key:'clareza',label:'Clareza da apresentação',weight:'25%'},{key:'relevancia',label:'Relevância e impacto',weight:'25%'},{key:'demonstracao',label:'Demonstração e resultados',weight:'25%'}] as const;
export function mediaAritmetica(n:Notas):number { validarNotas(n); return (n.criatividade+n.clareza+n.relevancia+n.demonstracao)/4; }
/** Alias de compatibilidade para consumidores antigos. */
export const notaPonderada = mediaAritmetica;
export function validarNotas(n:Partial<Notas>): asserts n is Notas { for(const k of Object.keys(PESOS) as (keyof Notas)[]){const v=n[k];if(!Number.isInteger(v)||v!<1||v!>5)throw new Error(`A nota de ${k} deve ser um inteiro entre 1 e 5.`);} }
export function normalizarBusca(s:string):string{return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR').trim();}
