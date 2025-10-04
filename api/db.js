// MySQL connection for asset APIs
const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'smartasset',
  multipleStatements: true
});

db.connect(err => {
  if (err) {
    console.error('DB connection error:', err);
  } else {
    console.log('Connected to MySQL (db.js)');
  }
});

module.exports = db;
// Global query error logger
const originalQuery = db.query.bind(db);
db.query = function(...args) {
  const callback = args[args.length - 1];
  if (typeof callback === 'function') {
    args[args.length - 1] = function(err, ...rest) {
      if (err) {
        console.error('DB QUERY ERROR:', err);
      }
      callback(err, ...rest);
    };
  }
  return originalQuery(...args);
};
