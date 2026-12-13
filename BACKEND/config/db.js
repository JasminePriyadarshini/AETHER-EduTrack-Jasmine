
const { Pool } = require('pg')

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
  ssl: false
})

pool.query('SELECT NOW()')
  .then(() => {
    console.log('PostgreSQL Connected Successfully!')
  })
  .catch(err => {
    console.error('Database Connection Error:', err.message)
  })

module.exports = pool
