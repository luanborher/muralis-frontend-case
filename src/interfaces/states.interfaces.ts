export interface StateName {
  "São Paulo": string[];
  "Rio de Janeiro": string[];
  "Minas Gerais": string[];
}

export type StateKey = keyof StateName;
