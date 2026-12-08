export interface StatsCardData {
  title: string;
  value: string | number;
  icon: string;
  color: string;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
}