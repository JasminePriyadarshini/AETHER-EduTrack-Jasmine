
const { Pool } = require('pg')

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
})

pool.query('SELECT NOW()')
  .then(() => {
    console.log('PostgreSQL Connected Successfully!')
  })
  .catch(err => {
    console.error('Database Connection Error:', err.message)
  })

module.exports = pool
