export interface Transaction {
  id: string;
  date: Date;
  amount: number;
  description: string;
  category: string;
  owner: string;
}
