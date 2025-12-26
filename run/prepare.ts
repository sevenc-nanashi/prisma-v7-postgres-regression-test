import { Client } from "pg";

const client = new Client({
  user: "myuser",
  host: "localhost",
  database: "mydatabase",
  password: "mypassword",
  port: 5433,
});

await client.connect();
console.log("Connected to the database.");

await client.query(`CREATE SCHEMA IF NOT EXISTS schema_1;`);
console.log("Schemas created.");

await client.end();
