export interface MapPoint {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  data?: any;
}

export interface MapEventCallback {
  (event: 'point-click', data: MapPoint): void;
  (event: 'country-click', data: { country: string; properties: any }): void;
  (event: 'country-hover', data: { country: string; properties: any }): void;
}

export interface LiboWorldMapOptions {
  container: string | HTMLElement;
  width?: number;
  height?: number;
  points?: MapPoint[];
  projection?: 'mercator' | 'orthographic';
  enableZoom?: boolean;
  enableDrag?: boolean;
  onPointClick?: (point: MapPoint) => void;
  onCountryClick?: (country: string, properties: any) => void;
  onCountryHover?: (country: string, properties: any) => void;
  theme?: {
    backgroundColor?: string;
    landColor?: string;
    borderColor?: string;
    borderHighlightColor?: string;
    pointColor?: string;
    pointHighlightColor?: string;
  };
}

export interface WorldMapData {
  type: string;
  objects: {
    countries: {
      type: string;
      geometries: any[];
    };
  };
}