export interface CatalogActivity {
  id: number;
  name: string;
  control?: 'quantity' | 'toggle' | 'select';
  toggleLabel?: string;
  options?: { value: string; label: string }[];
}

export interface Category {
  id: string;
  title: string;
  activities: CatalogActivity[];
}