import { PrismaClient } from "../generated/prisma/client";
import "dotenv/config";
import { listTables } from "./listTable";

await listTables();

const prisma = new PrismaClient();

console.log("Inserting a new record into MyModel...");
await prisma.myModel.create({
  data: { foo: "Hoge" },
});
await prisma.myModel.create({
  data: { foo: "Fuga" },
});
console.log("Record inserted successfully.");

console.log("Fetching all records from MyModel...");
const allRecords = await prisma.myModel.findMany();
console.log("All Records:", allRecords);
