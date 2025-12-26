import { PrismaClient } from "../generated/prisma/client";
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { listTables } from "./listTable";

await listTables();
console.log("Important: Schema exists in schema_1!")

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env["DATABASE_URL"]!,
  }),
});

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
