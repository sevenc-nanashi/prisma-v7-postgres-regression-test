import { $ } from "bun";
import fs from "node:fs";

function step(message: string) {
  console.log(`\n=== ${message} ===`);
}

step("Reproducing...");

step("Step 1: Starting Postgres container...");
await $`docker compose up -d postgres`;

step("Step 2: Waiting for Postgres to be ready...");
await new Promise((resolve) => setTimeout(resolve, 5000));

step("Step 3: Installing Prisma v6...");
await $`bun install prisma@6 @prisma/client@6`;

step("Step 4: Preparing the database schema...");
await fs.promises.copyFile("./prisma/schema-v6.prisma", "./prisma/schema.prisma");
await $`bun run ./run/prepare.ts`;

step("Step 5: Running Prisma Migration...");
await $`bun prisma migrate deploy`;

step("Step 6: Generating Prisma Client...");
await $`bun prisma generate`;

step("Step 7: Running the reproduction script...");
await $`bun run ./run/v6.ts`;

step("It should been working.");

step("Step 8: Tearing down Postgres container...");
await $`docker compose down`;

step("Step 9: Starting a new Postgres container...");
await $`docker compose up -d postgres`;

step("Step 10: Waiting for Postgres to be ready again...");
await new Promise((resolve) => setTimeout(resolve, 5000));

step("Step 11: Installing Prisma v7...");
await $`bun install prisma@7 @prisma/client@7`;

step("Step 12: Preparing the database schema for v7...");
await fs.promises.copyFile("./prisma/schema-v7.prisma", "./prisma/schema.prisma");
await $`bun run ./run/prepare.ts`;

step("Step 13: Running Prisma Migration for v7...");
await $`bun prisma migrate deploy`;

step("Step 14: Generating Prisma Client for v7...");
await $`bun prisma generate`;

step("Step 15: Running the reproduction script for v7...");
await $`bun run ./run/v7.ts`.nothrow();

step("It should be failing now.");

step("Step 16: Tearing down Postgres container...");
await $`docker compose down`;

step("Reproduction completed.");
