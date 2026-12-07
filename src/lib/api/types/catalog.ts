interface CatalogOption {
  value: string;
  label: string;
}

export interface ApiCatalogActivity {
  id: number;
  name: string;
  control?: 'quantity' | 'toggle' | 'select';
  toggleLabel?: string;
  options?: CatalogOption[];
}

export interface CatalogActivity {
  id: number;
  name: string;
  control?: 'quantity' | 'toggle' | 'select';
  toggleLabel?: string;
  options?: CatalogOption[];
}

export interface ApiCatalogs {
  "catalogs": {
    cie10: CatalogActivity[];
    'completed-endodontics': CatalogActivity[];
    'consultation-types': CatalogActivity[];
    'dental-operation': CatalogActivity[];
    'oral-surgery': CatalogActivity[];
    priority: CatalogActivity[];
    procedures: CatalogActivity[];
    'promotion-prevention': CatalogActivity[];
    referral: CatalogActivity[];
    'risk-management': CatalogActivity[];
    }
}

export interface Catalogs {
  cie10: CatalogActivity[];
  'completed-endodontics': CatalogActivity[];
  'consultation-types': CatalogActivity[];
  'dental-operation': CatalogActivity[];
  'oral-surgery': CatalogActivity[];
  priority: CatalogActivity[];
  procedures: CatalogActivity[];
  'promotion-prevention': CatalogActivity[];
  referral: CatalogActivity[];
  'risk-management': CatalogActivity[];
}