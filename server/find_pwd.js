const { Client } = require('pg');
const PASSWORDS = [
  'postgres', 'root', 'admin', 'password', 
  '1234', '12345', '123456', 'admin123', 
  'Parth', 'parth', 'test'
];

async function findPwd() {
  for (const pwd of PASSWORDS) {
    const client = new Client({
      user: 'postgres',
      host: 'localhost',
      database: 'postgres',
      password: pwd,
      port: 5432,
    });
    try {
      await client.connect();
      console.log(`FOUND_PWD: ${pwd}`);
      await client.end();
      process.exit(0);
    } catch (err) {
      // ignore
    }
  }
  console.log("NOT_FOUND");
}
findPwd();
