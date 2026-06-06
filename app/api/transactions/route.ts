import { Transaction } from "@/app/data/type";
import { promises as fs } from "fs";
import path from "path";

export async function GET() {
  const filePath = path.join(process.cwd(), "app", "data", "transactions.json");
  const file = await fs.readFile(filePath, "utf8");

  const transactions: Transaction[] = JSON.parse(file);

  return Response.json(transactions);
}
