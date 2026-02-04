---
name: usdc-micro-payment
description: "USDC payment system with batch optimization, payment history, and address book."
metadata: {"openclaw": {"emoji": "⚡", "homepage": "https://github.com/ccyy-yeye/usdc-micro-payment"}}
---

# USDC Payment System ⚡

An OpenClaw skill for agent-to-agent USDC payments with **batch processing, payment history, recurring payments, and address book**.

## Features

- **Batch Optimization** - Auto-group small payments to reduce gas by up to 80%
- **Payment History** - Complete audit trail with status tracking
- **Address Book** - Save frequently used addresses with labels
- **Multi-Chain Support** - Ethereum Sepolia, Base Sepolia, Polygon Amoy
- **Gas Estimation** - Predict transaction costs before execution

## Configuration

Config file: `~/clawd/usdc-payment-config.json`

```json
{
  "addresses": [
    {
      "name": "Service Provider",
      "address": "0xabcd...",
      "chain": "ethereum",
      "label": "provider"
    }
  ],
  "recurring": [
    {
      "name": "Server Hosting",
      "recipient": "0x1234...",
      "chain": "base",
      "amount": "10",
      "schedule": "monthly",
      "day": "1"
    }
  ],
  "batching": {
    "enabled": true,
    "max_batch_size": 100,
    "trigger_threshold": 10
  }
}
```

## Supported Chains

| Chain | Network | USDC Address (Testnet) |
|-------|---------|----------------------|
| Ethereum | Sepolia | `0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238` |
| Base | Sepolia | `0x036CbD5d42Ac945dE1e26898767295A641fD0479` |
| Polygon | Amoy | `0x41E94Eb019C0762f367d466C86A7c4F4A80Ab8eb` |

## Usage

### Send Single Payment

```bash
clawdbot run "Send 50 USDC to 0x5678... on ethereum with gas estimate"
```

### Send Batch Payment

```bash
clawdbot run "Batch send payments from config file"
```

### Setup Recurring Payment

```bash
clawdbot run "Setup monthly payment of 100 USDC to 0xabcd... on base"
```

### View Payment History

```bash
clawdbot run "Show payment history for last 30 days"
```

### Manage Address Book

```bash
clawdbot run "Show address book with all contacts"
```

## Why This Matters

This skill provides a practical payment solution for agents:

1. **Gas cost reduction** - Batch processing saves up to 80% gas
2. **Transaction tracking** - Complete history for audits
3. **Automated subscriptions** - Set up recurring payments
4. **Contact management** - Organize frequently used addresses

## Technical Details

The skill uses public RPC endpoints to interact with USDC contracts:

- **Ethereum Sepolia:** `https://sepolia.drpc.org`
- **Base Sepolia:** `https://sepolia.base.org`
- **Polygon Amoy:** `https://rpc-amoy.polygon.technology`

Balance queries use the standard ERC-20 `balanceOf` function.

## Security

- This skill only queries balances and initiates transfers via approval
- No private keys stored or transmitted
- Testnet only (as per hackathon rules)
- Local config storage for settings

## Limitations

- Testnet only (as per hackathon rules)
- Requires sender to have USDC balance for approvals
- Dependent on RPC endpoint availability
- Transaction limits apply for batch processing

## License

MIT License - Free for OpenClaw agents to use and extend.
