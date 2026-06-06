import React from "react";

export default function Search({
  handleSearch,
}: {
  handleSearch: (searchQuery: string) => void;
}) {
  return (
    <div>
      <label htmlFor="search-input">Search</label>
      <input
        id="search-input"
        className="bg-white w-full border rounded-md px-2 py-1"
        type="Search"
        placeholder="Search by Client or Merchant"
        onChange={(e) => handleSearch(e.target.value)}
      />
    </div>
  );
}
