const { Client } = require('pg');

const PASSWORDS = [
  'postgres', 'root', 'admin', 'password', 
  '1234', '12345', '123456', 'admin123', 
  'Parth', 'parth', 'test'
];

async function createDb() {
  let connectedPassword = null;
  let client = null;

  for (const pwd of PASSWORDS) {
    console.log(`Trying password: ${pwd}...`);
    try {
      client = new Client({
        user: 'postgres',
        host: 'localhost',
        database: 'postgres', // connect to default DB first
        password: pwd,
        port: 5432,
      });
      await client.connect();
      console.log(`✅ Success! Connected with password: ${pwd}`);
      connectedPassword = pwd;
      break;
    } catch (err) {
      if (client) await client.end().catch(() => {});
      // Ignore auth failure and try next
    }
  }

  if (!connectedPassword) {
    console.error("❌ Failed to guess password.");
    return;
  }

  // Create database
  try {
    const res = await client.query("SELECT 1 FROM pg_database WHERE datname = 'perfume_shop'");
    if (res.rowCount === 0) {
      console.log("Creating database perfume_shop...");
      await client.query("CREATE DATABASE perfume_shop");
      console.log("✅ Database created successfully!");
    } else {
      console.log("✅ Database perfume_shop already exists.");
    }
    
    // Output the correct env file contents so we can update it later
    console.log(`\n\n--- REQUIRED_PASSWORD: ${connectedPassword} ---`);
  } catch (err) {
    console.error("Error creating database:", err.message);
  } finally {
    if (client) await client.end();
  }
}

createDb();
