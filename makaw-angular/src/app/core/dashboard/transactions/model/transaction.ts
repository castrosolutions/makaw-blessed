export interface Transaction {
  id: string;
  date: number;
  amount: number;
  description: string;
  category: string;
  owner: string;
  periodicTransaction?: string;
}
