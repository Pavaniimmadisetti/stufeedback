const { Pool } = require('pg');
const { types } = require('pg');

// Keep DATE columns (OID 1082) as raw YYYY-MM-DD strings to avoid timezone shifts.
types.setTypeParser(1082, (value) => value);

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'course_feedback',
  user: 'postgres',
  password: 'Wakanda-1',
});

module.exports = pool;
