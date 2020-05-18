export interface Ptransaction {
  id: string;
  startAt: number;
  each: number;
  endAt: number;
  amount: number;
  description: string;
  category: string;
  owner: string;
  updated: number;
  editFromTheBegining?: boolean;
}
