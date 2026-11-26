/** Row shape for the Neon Realtime live expenses query. */
export interface LiveExpenseRow {
  id: string;
  text: string;
  amount: number;
  category: string;
  date: string | Date;
}
