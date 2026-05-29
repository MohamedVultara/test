const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const envPath = path.join(root, '.env');
const envDir = path.join(root, 'src', 'environments');

function parseDotEnv(content) {
  return content.split(/\r?\n/).reduce((result, line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return result;
    const eq = trimmed.indexOf('=');
    if (eq === -1) return result;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    result[key] = value;
    return result;
  }, {});
}

function writeEnvironmentFile(filename, values, production) {
  const filePath = path.join(envDir, filename);
  const content = `export const environment = {
  production: ${production},
  supabaseUrl: ${JSON.stringify(values.SUPABASE_URL || 'YOUR_SUPABASE_URL')},
  supabaseKey: ${JSON.stringify(values.SUPABASE_KEY || 'YOUR_SUPABASE_ANON_KEY')},
  googleMapsApiKey: ${JSON.stringify(values.GOOGLE_MAPS_API_KEY || 'YOUR_GOOGLE_MAPS_API_KEY')},
};
`;
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Generated ${path.relative(root, filePath)}`);
}

if (!fs.existsSync(envPath)) {
  console.warn('.env file not found. Using existing environment files or placeholder values.');
  process.exit(0);
}

const env = parseDotEnv(fs.readFileSync(envPath, 'utf8'));
writeEnvironmentFile('environment.ts', env, false);
writeEnvironmentFile('environment.prod.ts', env, true);
