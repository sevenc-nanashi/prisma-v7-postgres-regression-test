import "dotenv/config";
import { Client } from "pg";
export async function listTables() {
  const client = new Client({
    connectionString: process.env["DATABASE_URL"]!,
  });
  await client.connect();

  const res = await client.query(`
    SELECT table_schema, table_name
    FROM information_schema.tables
    WHERE table_type = 'BASE TABLE' AND table_schema NOT IN ('pg_catalog', 'information_schema');
  `);

  console.log("Tables in the database:");
  res.rows.forEach((row) => {
    console.log(`- ${row.table_schema}.${row.table_name}`);
  });

  await client.end();
}
