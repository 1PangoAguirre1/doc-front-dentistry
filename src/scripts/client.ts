
interface CatalogOption {
  value: string;
  label: string;
}

export interface CatalogActivity {
  id: number;
  name: string;
  control?: 'quantity' | 'toggle' | 'select';
  toggleLabel?: string;
  options?: CatalogOption[];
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

const API_URL = 'http://10.91.15.250:8000/api/catalogs/';

export async function getCatalogs(): Promise<Catalogs> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Error al cargar los catálogos: ${response.status}`);
  }

  const data = await response.json();

  return data.catalogs ?? data;
}

export interface Dentist {
  id: number;
  name: string;
  identificationNumber: string;
}

export interface Branch {
  id: number;
  name: string;
}

export interface Session {
  dentist: Dentist;
  branch: Branch;
}

export async function getSession(): Promise<Session> {
  const response = await fetch(
    'http://10.91.15.250:8000/api/accounts/me',
    {
      credentials: 'include',
    },
  );

  if (!response.ok) {
    throw new Error(`Error al cargar la sesión: ${response.status}`);
  }

  return response.json();
}