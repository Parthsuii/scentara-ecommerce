const { User } = require('./server/models');
const { connectDB } = require('./server/config/db');

async function check() {
  await connectDB();
  const email = process.argv[2] || 'testverify@example.com';
  const user = await User.findOne({ where: { email } });
  console.log("TOKEN:", user ? user.verification_token : "USER NOT FOUND");
  process.exit();
}
check();
