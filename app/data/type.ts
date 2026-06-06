export type TransactionStatus = "pending" | "reconciled" | "flagged";

export type TransactionStatusFilter = "all" | TransactionStatus;

export type Transaction = {
  id: string;
  client: string;
  merchant: string;
  amount: number;
  date: string;
  status: TransactionStatus;
};
