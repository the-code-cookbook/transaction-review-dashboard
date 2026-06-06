import React from "react";
import { Transaction } from "../data/type";

const thStyle = "px-2 py-1";
const tdStyle = "px-2 py-1";
export default function TransactionsTable({
  transactions,
  markReconciled,
}: {
  transactions: Transaction[];
  markReconciled: (transactionId: string) => void;
}) {
  return (
    <div className="border rounded-md overflow-x-auto">
      {transactions.length === 0 ? (
        <p className="px-2 py-1">No Transactions Found</p>
      ) : (
        <table className="bg-white min-w-full text-left">
          <thead className="bg-slate-200">
            <tr>
              <th className={thStyle}>Id</th>
              <th className={thStyle}>Client</th>
              <th className={thStyle}>Merchant</th>
              <th className={thStyle}>Amount</th>
              <th className={thStyle}>Date</th>
              <th className={thStyle}>Status</th>
              <th className={thStyle}>Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => {
              const canReconcile = transaction.status === "pending";
              return (
                <tr key={transaction.id}>
                  <td className={tdStyle}>{transaction.id}</td>
                  <td className={tdStyle}>{transaction.client}</td>
                  <td className={tdStyle}>{transaction.merchant}</td>
                  <td className={tdStyle}>{transaction.amount}</td>
                  <td className={tdStyle}>{transaction.date}</td>
                  <td className={tdStyle}>{transaction.status}</td>
                  <td className={tdStyle}>
                    {canReconcile && (
                      <button
                        type="button"
                        className="bg-slate-800 text-white rounded-md px-2 py-1"
                        onClick={() => markReconciled(transaction.id)}
                      >
                        Mark Reconciled
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
