export type ViewState = 'dashboard' | 'directory' | 'navigator';

export interface Incident {
  id: string;
  title: string;
  location: string;
  timeAgo: string;
  description: string;
  severity: 'critical' | 'major' | 'minor' | 'fixed';
  imageUrl: string;
  riskIndex?: number;
  lat: number;
  lng: number;
}

export interface RouteOption {
  id: string;
  name: string;
  time: string;
  smoothness: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  isRecommended?: boolean;
}