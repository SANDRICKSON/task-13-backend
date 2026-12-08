const dns = require('dns');
const mongoose = require('mongoose');

/**
 * MongoDB Atlas-თან დაკავშირების ფუნქცია
 */
const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI ცვლადი არ არის მითითებული .env ფაილში.');
    }

    // Windows-ზე SRV DNS ჩანაწერების სტაბილური გახსნისთვის
    if (process.env.MONGO_URI.startsWith('mongodb+srv://')) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
    }

    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB წარმატებით დაუკავშირდა: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB-სთან დაკავშირების შეცდომა: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
