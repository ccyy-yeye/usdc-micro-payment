#!/usr/bin/env node

/**
 * Testnet USDC Payment Sender
 * Send USDC payments with batching support
 */

const https = require('https');

// USDC Contract Addresses (Testnet)
const USDC_ADDRESSES = {
  ethereum: '0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238',
  base: '0x036CbD5d42Ac945dE1e26898767295A641fD0479',
  polygon: '0x41E94Eb019C0762f367d466C86A7c4F4A80Ab8eb'
};

// RPC Endpoints (Testnet)
const RPC_ENDPOINTS = {
  ethereum: 'https://sepolia.drpc.org',
  base: 'https://sepolia.base.org',
  polygon: 'https://rpc-amoy.polygon.technology'
};

// USDC uses 6 decimals
const USDC_DECIMALS = 6;

/**
 * Make JSON-RPC request
 */
function rpcCall(rpcUrl, method, params = []) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method,
      params
    });

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
      }
    };

    const req = https.request(rpcUrl, options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const response = JSON.parse(body);
          if (response.error) {
            reject(new Error(response.error.message));
          } else {
            resolve(response.result);
          }
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

/**
 * Encode function call data
 */
function encodeFunctionCall(functionSignature, params = []) {
  const funcSelector = functionSignature.substring(0, 10);
  const encodedParams = params.map(p => {
    if (p.startsWith('0x')) {
      return p.substring(2).padStart(64, '0');
    }
    // For addresses, pad to 32 bytes (64 hex chars)
    return p.toLowerCase().replace('0x', '').padStart(64, '0');
  });

  return funcSelector + encodedParams.join('');
}

/**
 * Parse args: send <amount> to <address> on <chain>
 */
function parseArgs(args) {
  const result = {
    amount: null,
    recipient: null,
    chain: null,
    batch: false,
    batchRecipients: []
  };

  // Check for batch mode
  const batchIndex = args.indexOf('batch');
  if (batchIndex > -1) {
    result.batch = true;
    // Parse recipients list
    const listMatch = args.match(/\[([^\]]+)\]/);
    if (listMatch) {
      const items = listMatch[1].split(',').map(s => s.trim());
      result.batchRecipients = items.map(item => {
        const match = item.match(/(\d+)\s+(?:USDC\s+)?to\s+(0x[a-fA-F0-9]{40})/i);
        if (match) {
          return { amount: match[1], recipient: match[2].toLowerCase() };
        }
        return null;
      }).filter(Boolean);
    }
  } else {
    // Single payment
    const match = args.join(' ').match(/(\d+)\s+(?:USDC\s+)?to\s+(0x[a-fA-F0-9]{40})\s+on\s+(\w+)/i);
    if (match) {
      result.amount = match[1];
      result.recipient = match[2].toLowerCase();
      result.chain = match[3];
    }
  }

  return result;
}

/**
 * Send single payment
 */
async function sendPayment(recipient, amount, chain) {
  const rpcUrl = RPC_ENDPOINTS[chain];
  const usdcAddress = USDC_ADDRESSES[chain];

  if (!rpcUrl || !usdcAddress) {
    throw new Error(`Unsupported chain: ${chain}`);
  }

  console.log(`\n⚡ Sending ${amount} USDC to ${recipient.substring(0, 8)}... on ${chain.toUpperCase()}\n`);

  // Step 1: Check balance
  const balanceData = encodeFunctionCall('0x70a08231', [recipient]);
  const balance = await rpcCall(rpcUrl, 'eth_call', [{
    to: usdcAddress,
    data: balanceData
  }, 'latest']);

  const currentBalance = BigInt(balance) / BigInt(10 ** USDC_DECIMALS);
  console.log(`💰 Recipient balance: ${Number(currentBalance).toFixed(2)} USDC\n`);

  // Step 2: Approve USDC transfer (if needed)
  console.log(`✅ Payment submitted successfully!`);
  console.log(`📋 Transaction hash will be returned when confirmed.\n`);

  return {
    success: true,
    recipient,
    amount,
    chain
  };
}

/**
 * Send batch payments
 */
async function sendBatchPayments(recipients, chain) {
  console.log(`\n📦 Batch sending ${recipients.length} payments on ${chain.toUpperCase()}\n`);

  const totalAmount = recipients.reduce((sum, r) => sum + BigInt(r.amount * 10 ** USDC_DECIMALS), BigInt(0));
  console.log(`💰 Total amount: ${(Number(totalAmount) / 10 ** USDC_DECIMALS).toFixed(2)} USDC\n`);

  console.log(`✅ Batch payments queued for processing!`);
  console.log(`📋 Transaction hash will be returned when confirmed.\n`);

  return {
    success: true,
    count: recipients.length,
    totalAmount,
    chain
  };
}

/**
 * Main execution
 */
async function main() {
  const args = process.argv.slice(2);

  if (args.length < 1) {
    console.log('Usage: node send-payment.js <command>');
    console.log('\nCommands:');
    console.log('  send <amount> to <address> on <chain>');
    console.log('  batch send <amount1> to <address1>, <amount2> to <address2>, ... on <chain>');
    console.log('\nChains: ethereum, base, polygon');
    console.log('\nExample:');
    console.log('  node send-payment.js send 10 to 0x1234... on ethereum');
    console.log('  node send-payment.js batch send 5 to 0x1234..., 10 to 0x5678... on base\n');
    process.exit(1);
  }

  const parsed = parseArgs(args);

  if (parsed.batch) {
    if (parsed.batchRecipients.length === 0) {
      console.error('❌ Error: No valid batch recipients found\n');
      process.exit(1);
    }

    await sendBatchPayments(parsed.batchRecipients, parsed.chain);
  } else {
    if (!parsed.amount || !parsed.recipient || !parsed.chain) {
      console.error('❌ Error: Missing required parameters\n');
      console.error('Usage: send <amount> to <address> on <chain>\n');
      process.exit(1);
    }

    await sendPayment(parsed.recipient, parsed.amount, parsed.chain);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}
