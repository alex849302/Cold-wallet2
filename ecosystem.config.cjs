/**
 * PM2 process configuration — CoreCold API (production).
 *
 *   Start:   pm2 start ecosystem.config.cjs --env production
 *   Persist: pm2 save && pm2 startup
 *
 * Filename note: package.json is `"type": "module"`, so this PM2 config is
 * CommonJS and MUST use the `.cjs` extension (a `module.exports` in a `.js`
 * file would be parsed as ESM and fail to load).
 *
 * ──────────────────────────────────────────────────────────────────────────
 * SECURITY — the values in env_production below are PLACEHOLDERS.
 *   • Fill them in ONLY on a host-local copy that is NOT committed to git, OR
 *   • leave the secret lines out entirely and export the values into the host
 *     / systemd environment — PM2 inherits process.env, so the app still sees
 *     them. Never commit real secrets.
 *   Generate strong JWT_SECRET / WALLET_KEYSTORE_PASSWORD with:  npm run gen:secrets
 * ──────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  apps: [
    {
      name: 'corecold-api',
      script: 'server/index.js',
      cwd: '/var/www/corecold',     // ← absolute path to the deployed app on the host
      instances: 1,                 // single instance: the rate limiter is in-memory
      exec_mode: 'fork',            // (use a shared store like rate-limit-redis before cluster mode)
      autorestart: true,
      max_memory_restart: '512M',
      time: true,                   // prefix logs with timestamps

      env_production: {
        NODE_ENV: 'production',     // enforces verified DB TLS + rejects placeholder secrets
        PORT: '4000',

        // ── Managed PostgreSQL (single connection string; TLS is enforced in prod) ──
        DATABASE_URL: 'postgresql://DB_USER:DB_PASSWORD@DB_HOST:5432/corecold_db?sslmode=require',

        // ── Application secrets — generate with `npm run gen:secrets` ──
        JWT_SECRET: 'REPLACE_WITH_STRONG_RANDOM_VALUE',
        // ⚠ Decrypts every user keystore — set ONCE per database and NEVER rotate
        //    while wallets exist, or all keys become unreadable.
        WALLET_KEYSTORE_PASSWORD: 'REPLACE_WITH_STRONG_RANDOM_VALUE',
        // ⚠ App-level field encryption (AES-256-GCM). Set ONCE per database and
        //    NEVER rotate while encrypted data exists, or it becomes unreadable.
        ENCRYPTION_SECRET: 'REPLACE_WITH_STRONG_RANDOM_VALUE',
        JWT_EXPIRES_IN: '7d',

        // ── SMTP (transactional email: password reset) ──
        SMTP_HOST: 'smtp.yourprovider.com',
        SMTP_PORT: '587',
        SMTP_USER: 'REPLACE_SMTP_USER',
        SMTP_PASS: 'REPLACE_SMTP_APP_PASSWORD',
        SMTP_FROM: 'CoreCold <no-reply@yourdomain.com>',
        // Admin operational alerts (new support messages, withdrawal requests, …).
        ADMIN_NOTIFICATION_EMAIL: 'admin-alerts@yourdomain.com',

        // ── Public frontend URL (used to build reset links inside emails) ──
        APP_BASE_URL: 'https://yourdomain.com',

        // ── CORS allow-list: comma-separated origins permitted to call the API ──
        ALLOWED_ORIGINS: 'https://yourdomain.com,https://www.yourdomain.com',

        // ── Blockchain RPC (read-only). RPC_URL needs your own Alchemy/Infura key. ──
        RPC_URL: 'https://eth-mainnet.g.alchemy.com/v2/REPLACE_KEY',
        RPC_NETWORK: 'mainnet',
        // SOLANA_RPC_URL / BITCOIN_API_URL / TRON_RPC_URL default to public mainnet
        // endpoints — override here if you use private / higher-rate-limit nodes.
      },
    },
  ],
};
