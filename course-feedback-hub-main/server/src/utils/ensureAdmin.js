const bcrypt = require('bcryptjs');
const pool = require('../config/db');

async function ensureDefaultAdmin() {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await pool.query(
    `
    INSERT INTO auth_users (email, password, role)
    VALUES ('admin@college.edu', $1, 'admin')
    ON CONFLICT (email) DO UPDATE
    SET
      password = EXCLUDED.password,
      role = 'admin'
    `,
    [hashedPassword]
  );
}

module.exports = { ensureDefaultAdmin };
