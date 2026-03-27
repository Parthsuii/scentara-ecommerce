const app = require('./app');
const { connectDB, sequelize } = require('./config/db');
const config = require('./config/env');

const startServer = async () => {
  try {
    await connectDB();
    
    // Sync models in development
    if (config.nodeEnv === 'development') {
      await sequelize.sync({ alter: true });
      console.log('🔄 Models synced with database');
    }

    app.listen(config.port, () => {
      console.log(`🚀 Server running on port ${config.port} in ${config.nodeEnv} mode`);
    });
  } catch (error) {
    console.error('❌ Server startup failed:', error);
    process.exit(1);
  }
};

startServer();
