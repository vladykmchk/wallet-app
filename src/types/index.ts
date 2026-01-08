export interface Transaction {
  id: string;
  type: 'Payment' | 'Credit';
  amount: number;
  name: string;
  description: string;
  date: string;
  pending: boolean;
  authorizedUser: string | null;
  icon: string;
}

export interface WalletData {
  cardLimit: number;
  cardBalance: number;
  transactions: Transaction[];
}

