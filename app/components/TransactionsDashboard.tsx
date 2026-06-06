"use client";

import { useEffect, useState } from "react";
import TransactionsTable from "./TransactionsTable";
import { Transaction, TransactionStatusFilter } from "../data/type";
import Search from "./Search";
import Filter from "./Filter";

export default function TransactionsDashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filter, setFilter] = useState<TransactionStatusFilter>("all");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState<number>(0);

  useEffect(() => {
    async function fetchTransactions() {
      try {
        const response = await fetch("/api/transactions");

        if (!response.ok) {
          throw new Error("Failed to fetch transactions.");
        }

        const data = await response.json();
        setTransactions(data);
      } catch {
        setError("Couldn't fetch the data.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchTransactions();
  }, [retryCount]);

  const managedTransactions = transactions.filter((transaction) => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase();

    const matchSearch =
      normalizedQuery === "" ||
      transaction.client.toLocaleLowerCase().includes(normalizedQuery) ||
      transaction.merchant.toLocaleLowerCase().includes(normalizedQuery);

    const matchFilter =
      filter === "all" || transaction.status.toLocaleLowerCase() === filter;

    return matchSearch && matchFilter;
  });

  const transactionsCount = managedTransactions.length;

  const transactionsAmount = managedTransactions.reduce(
    (sum, transaction) => sum + transaction.amount,
    0,
  );

  const pendingCount = managedTransactions.filter(
    (transaction) => transaction.status === "pending",
  ).length;

  function markReconciled(transactionId: string) {
    setTransactions((prev) =>
      prev.map((transaction) =>
        transaction.id === transactionId
          ? { ...transaction, status: "reconciled" }
          : transaction,
      ),
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <div className="mb-2 grid grid-cols-2 gap-2">
        <Search handleSearch={setSearchQuery} />
        <Filter handleFilter={setFilter} />
      </div>

      <div className="mb-2 w-full grid grid-cols-3 gap-2">
        <div className="bg-white border rounded-md px-2 py-1">
          <p>visible transactions count</p>
          <p className="font-semibold text-xl">{transactionsCount}</p>
        </div>

        <div className="bg-white border rounded-md px-2 py-1">
          <p>visible total amount</p>
          <p className="font-semibold text-xl">{transactionsAmount}</p>
        </div>

        <div className="bg-white border rounded-md px-2 py-1">
          <p>pending count</p>
          <p className="font-semibold text-xl">{pendingCount}</p>
        </div>
      </div>

      {isLoading ? (
        <div className="rounded-md border bg-white px-3 py-4">
          Loading transactions...
        </div>
      ) : error ? (
        <div className="rounded-md border bg-white px-3 py-4">
          <p>{error}</p>

          <button
            type="button"
            className="mt-3 rounded-md bg-slate-800 px-3 py-2 text-white"
            onClick={() => {
              setIsLoading(true);
              setError(null);
              setRetryCount((count) => count + 1);
            }}
          >
            Try again
          </button>
        </div>
      ) : (
        <TransactionsTable
          transactions={managedTransactions}
          markReconciled={markReconciled}
        />
      )}
    </div>
  );
}
