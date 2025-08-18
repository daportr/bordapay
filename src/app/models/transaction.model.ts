export type TxDirection = 'credit' | 'debit';
export type TxStatus = 'success' | 'pending' | 'failed';

export interface TransactionItem {
  id: string;
  title: string;          // e.g. "Transfer to Ade"
  subtitle?: string;      // e.g. "UBA • 0123456789"
  direction: TxDirection; // credit | debit
  amount: number;         // 125000.45
  currency: string;       // "NGN"
  date: string | Date;    // ISO or Date
  status: TxStatus;       // success | pending | failed
  icon?: string;          // fallback icon name or path
  countryCode?: string;   // ISO-2 (to show flag), e.g. "ng"
  fx?: {                  // optional FX info (if txn is cross-currency)
    baseCurrency: string; // "USD"
    rate: number;         // 1 USD = 1540 NGN
  };
}
