const fs = require('fs')
const path = require('path')
const { createClient } = require('@supabase/supabase-js')

const root = path.resolve(__dirname, '..')
const envPath = path.join(root, '.env')

function parseDotEnv(content) {
  return content.split(/\r?\n/).reduce((result, line) => {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) return result
    const eq = trimmed.indexOf('=')
    if (eq === -1) return result
    const key = trimmed.slice(0, eq).trim()
    let value = trimmed.slice(eq + 1).trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }
    result[key] = value
    return result
  }, {})
}

if (!fs.existsSync(envPath)) {
  console.error('.env file not found. Copy .env.example to .env and fill your values.')
  process.exit(1)
}

const env = parseDotEnv(fs.readFileSync(envPath, 'utf8'))
const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, ADMIN_EMAIL, ADMIN_PASSWORD } = env

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in .env')
  process.exit(1)
}
if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

async function main() {
  console.log('Creating admin user:', ADMIN_EMAIL)

  const { data, error } = await supabase.auth.admin.createUser({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    email_confirm: true,
    user_metadata: {
      role: 'admin',
      full_name: 'Admin User',
    },
  })

  if (error) {
    console.error('Failed to create admin user:', error.message)
    process.exit(1)
  }

  console.log('Admin user created successfully. ID:', data.user?.id)
}

main().catch((error) => {
  console.error('Unexpected error:', error)
  process.exit(1)
})
