export interface GPSCoordinate {latitude:number;longitude:number;accuracy:number;timestamp:string}
export interface AreaConversion {bigha:number;kattha:number;dhur:number;totalBigha:number;totalKattha:number;totalDhur:number;squareFeet:number;squareMeters:number}
export interface LandMeasurement {id:string;landName:string;coordinates:GPSCoordinate[];areaInSquareMeters:number;areaInSquareFeet:number;bigha:number;kattha:number;dhur:number;totalBigha:number;totalKattha:number;totalDhur:number;startTime:string;finishTime:string;duration:number;averageGpsAccuracy:number;createdAt:string}
export interface MeasurementHistory {measurements:LandMeasurement[]}
