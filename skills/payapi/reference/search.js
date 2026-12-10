#!/usr/bin/env node

/**
 * PayAPI Market Catalogue Search
 * 
 * Zero-dependency helper script for searching the PayAPI Market catalogue.
 * CommonJS, Node 18+. If your project uses ES modules, save it as search.cjs.
 * 
 * Usage:
 *   node search.js "uk property"
 *   node search.js "school" --verified-only=false
 *   node search.js "finance" --category --limit=10
 * 
 * Options:
 *   --verified-only=<true|false>  Default: true
 *   --limit=<number>              Default: 20
 *   --category                    Search by category instead of free-text
 *   --json                        Output raw JSON
 * 
 * Examples:
 *   node search.js "uk hmo"
 *   node search.js "Data" --category
 *   node search.js "property" --limit=5 --json
 */

const https = require('https');

const BASE_URL = 'https://payapi.market';

function parseArgs(args) {
  const query = args.find((a) => !a.startsWith('--'));
  const flags = args.filter((a) => a.startsWith('--'));

  const options = {
    query,
    verifiedOnly: true,
    limit: 20,
    category: false,
    json: false,
  };

  for (const flag of flags) {
    if (flag === '--category') options.category = true;
    else if (flag === '--json') options.json = true;
    else if (flag.startsWith('--verified-only=')) {
      options.verifiedOnly = flag.split('=')[1] === 'true';
    } else if (flag.startsWith('--limit=')) {
      options.limit = parseInt(flag.split('=')[1], 10);
    }
  }

  return options;
}

function get(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          if (res.statusCode !== 200) {
            reject(new Error(`HTTP ${res.statusCode}: ${data}`));
          } else {
            try {
              resolve(JSON.parse(data));
            } catch (err) {
              reject(new Error(`Invalid JSON: ${err.message}`));
            }
          }
        });
      })
      .on('error', reject);
  });
}

function formatListing(listing) {
  const verified = listing.payment_verified ? '✓' : '✗';
  const price = `$${listing.price_min}`;
  const name = listing.name || listing.slug;
  const provider = listing.provider_name || '?';
  const category = listing.category || '?';
  
  return `${verified} ${name} (${provider}) - ${price} - ${category}\n   ${listing.base_url}`;
}

function printResults(data, options) {
  if (options.json) {
    console.log(JSON.stringify(data, null, 2));
    return;
  }

  const results = data.results || [];
  const total = data.total ?? data.total_matches ?? 0;
  const count = data.count || 0;

  console.log(`\nFound ${count} of ${total} listings:\n`);

  if (results.length === 0) {
    console.log('  (no results)');
    if (options.verifiedOnly) {
      console.log('\nTry again with --verified-only=false to include unverified listings.');
    }
    return;
  }

  for (const listing of results) {
    console.log(formatListing(listing));
  }

  console.log('');
  console.log(`Legend: ✓ = settlement-verified, ✗ = live but unverified`);
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    console.log(`
PayAPI Market Catalogue Search

Usage:
  node search.js "uk property"
  node search.js "school" --verified-only=false
  node search.js "Data" --category --limit=10

Options:
  --verified-only=<true|false>  Default: true
  --limit=<number>              Default: 20
  --category                    Search by category instead of free-text
  --json                        Output raw JSON

Examples:
  node search.js "uk hmo"
  node search.js "Data" --category
  node search.js "property" --limit=5 --json
`);
    process.exit(0);
  }

  const options = parseArgs(args);

  if (!options.query) {
    console.error('Error: Query is required.');
    console.error('Run with --help for usage.');
    process.exit(1);
  }

  const endpoint = options.category ? 'list' : 'search';
  const param = options.category ? 'category' : 'q';
  const url = `${BASE_URL}/agent/${endpoint}?${param}=${encodeURIComponent(
    options.query
  )}&verified_only=${options.verifiedOnly}&limit=${options.limit}`;

  try {
    const data = await get(url);
    printResults(data, options);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { parseArgs, get, formatListing };
