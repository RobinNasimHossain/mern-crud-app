// Vercel serverless entry point. Exposes the Express app as a handler.
// The `rewrites` block in vercel.json forwards /api/* to this function so
// Express handles routing internally (matching the local-dev behaviour).
const app = require('../server/src/app');

module.exports = app;
