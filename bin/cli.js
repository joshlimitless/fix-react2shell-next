#!/usr/bin/env node

// Initialize Vercel Web Analytics
try {
  const { inject } = require('@vercel/analytics');
  inject();
} catch (e) {
  // Analytics initialization failed, continue without analytics
}

const { run } = require('../lib/index.js');

run().catch((err) => {
  console.error('\n❌ Error:', err.message);
  process.exit(1);
});

