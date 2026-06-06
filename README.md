# Transaction Review Dashboard

## Coding Challenge

Build a small **Transaction Review Dashboard** using **React, Next.js, and TypeScript**.

Care facility admins use this dashboard to review card transactions and mark approved expenses as reconciled.

---

## Data

You are given a local JSON file:

```txt
app/data/transactions.json
```

```json
[
  {
    "id": "txn_001",
    "client": "Anna Keller",
    "merchant": "REWE",
    "amount": 34.87,
    "date": "2026-05-18",
    "status": "pending"
  },
  {
    "id": "txn_002",
    "client": "Peter Hoffmann",
    "merchant": "Apotheke am Markt",
    "amount": 12.99,
    "date": "2026-05-18",
    "status": "reconciled"
  },
  {
    "id": "txn_003",
    "client": "Miriam Schulte",
    "merchant": "dm",
    "amount": 22.45,
    "date": "2026-05-17",
    "status": "pending"
  },
  {
    "id": "txn_004",
    "client": "Jonas Weber",
    "merchant": "Taxi Stuttgart",
    "amount": 18.7,
    "date": "2026-05-16",
    "status": "flagged"
  }
]
```

---

## Task

Create an API route:

```txt
app/api/transactions/route.ts
```

It should read `app/data/transactions.json` and return the transactions as JSON.

Then build a frontend that:

1. Fetches transactions from `/api/transactions`.
2. Displays them in a list or table.
3. Allows searching by client or merchant.
4. Allows filtering by status: `all`, `pending`, `reconciled`, `flagged`.
5. Shows a small summary:
   - visible transactions count
   - visible total amount
   - pending count
6. Lets the user mark a `pending` transaction as `reconciled`.
7. Handles loading, error, and empty states.

---

## Notes

Local React state is enough.

You do not need to persist changes back to the JSON file.
