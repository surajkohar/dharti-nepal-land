import {area,polygon,distance,point,kinks} from '@turf/turf';import type {GPSCoordinate} from '../types';
function shape(c:GPSCoordinate[]){const r=c.map(p=>[p.longitude,p.latitude]);r.push([...r[0]]);return polygon([r])}
export function calculateArea(c:GPSCoordinate[]){return c.length<3?0:area(shape(c))}
export function hasIntersections(c:GPSCoordinate[]){return c.length>=3&&kinks(shape(c)).features.length>0}
export function walkingDistance(c:GPSCoordinate[]){return c.slice(1).reduce((s,p,i)=>s+distance(point([c[i].longitude,c[i].latitude]),point([p.longitude,p.latitude]),{units:'meters'}),0)}
