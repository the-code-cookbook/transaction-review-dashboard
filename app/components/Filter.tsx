import React from "react";
import { TransactionStatusFilter } from "../data/type";

export default function Search({
  handleFilter,
}: {
  handleFilter: (filter: TransactionStatusFilter) => void;
}) {
  return (
    <div>
      <label htmlFor="filter-input">Filter</label>
      <select
        id="filter-input"
        onChange={(e) =>
          handleFilter(e.target.value as TransactionStatusFilter)
        }
        className="bg-white w-full border rounded-md px-2 py-1"
      >
        <option value="all">All</option>
        <option value="pending">Pending</option>
        <option value="reconciled">Reconciled</option>
        <option value="flagged">Flagged</option>
      </select>
    </div>
  );
}
