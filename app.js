const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const app = express();

const db = require('./db/connectDb')

const web = require('./routes/web');

app.use(express.json());

// ✅ Simple MySQL connection check
db.query('SELECT 1')
  .then(() => console.log('✅ MySQL Connected Successfully!'))
  .catch(error => console.error('❌ MySQL Connection Failed:', error.message));
  
//API routes
app.use('/app', web);

//Start server
app.listen(process.env.PORT, () => console.log(`Server started on port ${process.env.PORT}`));