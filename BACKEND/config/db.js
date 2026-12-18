
const { Pool } = require('pg')

// ==========================================
// DATABASE CONFIGURATION
// Supports Neon DATABASE_URL and local PostgreSQL
// ==========================================

const useConnectionString = Boolean(process.env.DATABASE_URL)

const requiredVariables = [
  'DB_USER',
  'DB_HOST',
  'DB_NAME',
  'DB_PASSWORD'
]

if (!useConnectionString) {
  const missingVariables = requiredVariables.filter(
    (key) => !process.env[key]
  )

  if (missingVariables.length > 0) {
    throw new Error(
      `Missing database environment variables: ${missingVariables.join(', ')}`
    )
  }
}

const useSSL =
  process.env.DB_SSL === 'true' || useConnectionString

const poolConfig = {
  ...(useConnectionString
    ? {
        connectionString: process.env.DATABASE_URL
      }
    : {
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT || 5432)
      }),

  ssl: useSSL
    ? {
        rejectUnauthorized:
          process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false'
      }
    : false,

  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000
}

const pool = new Pool(poolConfig)

// ==========================================
// DATABASE CONNECTION EVENTS
// ==========================================

pool.on('connect', () => {
  console.log('PostgreSQL connection established.')
})

pool.on('error', (error) => {
  console.error(
    'Unexpected PostgreSQL pool error:',
    error.message
  )
})

// ==========================================
// INITIAL CONNECTION CHECK
// ==========================================

pool.query('SELECT NOW()')
  .then((result) => {
    console.log(
      'PostgreSQL Connected Successfully!',
      result.rows[0].now
    )
  })
  .catch((error) => {
    console.error(
      'Database Connection Failed:',
      error.message
    )
  })

module.exports = pool
