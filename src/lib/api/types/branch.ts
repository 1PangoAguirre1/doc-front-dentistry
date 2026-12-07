export interface ApiBranch {
  id: number;
  name: string;
}

export interface Branch {
  id: number;
  name: string;
}

export interface PaginatedBranches {
  items: Branch[];
}