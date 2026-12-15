import type {LandMeasurement} from '../types';const KEY='nepal_land_measurement_history',TTL=7200000;
function read():LandMeasurement[]{const raw=localStorage.getItem(KEY);if(!raw)return [];try{const v:unknown=JSON.parse(raw);return Array.isArray(v)?v.filter((x):x is LandMeasurement=>typeof x==='object'&&x!==null&&typeof x.id==='string'&&typeof x.createdAt==='string'&&Array.isArray(x.coordinates)):[]}catch{return []}}
export function cleanExpiredMeasurements(){const items=read().filter(x=>Number.isFinite(Date.parse(x.createdAt))&&Date.now()-Date.parse(x.createdAt)<TTL);localStorage.setItem(KEY,JSON.stringify(items));return items}
export function getMeasurementHistory(){return cleanExpiredMeasurements().sort((a,b)=>Date.parse(b.createdAt)-Date.parse(a.createdAt))}
export function saveMeasurement(m:LandMeasurement){localStorage.setItem(KEY,JSON.stringify([m,...cleanExpiredMeasurements().filter(x=>x.id!==m.id)]))}
export function deleteMeasurement(id:string){localStorage.setItem(KEY,JSON.stringify(cleanExpiredMeasurements().filter(x=>x.id!==id)))}
