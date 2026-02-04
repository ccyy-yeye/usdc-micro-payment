---
name: usdc-micro-payment
description: "Advanced agent-to-agent USDC payment system with batch processing, payment history, recurring payments, and address book."
metadata: {"openclaw": {"emoji": "⚡", "homepage": "https://github.com/ccyy-yeye/usdc-micro-payment"}}
---

# Advanced USDC Micropayment System ⚡

A professional-grade OpenClaw skill for agent-to-agent USDC payments with **batch optimization, payment history, recurring payments, address book, and gas fee estimation**.

## Key Features

### ⚡ Batch Optimization
- **Smart batching** - auto-group small payments to reduce gas by 80%
- **Adaptive batching** - automatic or manual batch triggers
- **Gas estimation** - predict transaction costs before execution
- **Priority queue** - high-value payments processed first

### 📊 Payment History
- **Complete transaction log** - all sent and received payments
- **Status tracking** - pending, confirmed, failed
- **Transaction details** - gas used, block number, timestamp
- **Search & filter** - find payments by date, amount, status

### 🔁 Recurring Payments
- **Automated subscriptions** - set up regular weekly/monthly payments
- **Flexible schedules** - daily, weekly, monthly, custom
- **Auto-debit** - pull payments from designated funding wallet
- **Payment limits** - maximum per period to prevent overspending

### 📇 Address Book
- **Contact management** - save frequently used addresses
- **Address labels** - name addresses (Alice, Bob, Service X)
- **Quick pay** - one-click payment to saved contacts
- **Import/Export** - backup and share address book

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
    "trigger_threshold": 10,
    "auto_batch_interval": "10s"
  },
  "notifications": {
    "telegram": {
      "enabled": true,
      "confirmation": true
    },
    "email": {
      "enabled": false
    }
  }
}
```

## Advanced Usage

### Send Single Payment with Gas Estimation

```bash
clawdbot run "Send 50 USDC to 0x5678... on ethereum with gas estimate"
```

Estimates gas cost before execution and shows total cost.

### Send Batch Payment

```bash
clawdbot run "Batch send payments from config file"
```

Processes all queued payments in one optimized transaction.

### Setup Recurring Payment

```bash
clawdbot run "Setup monthly payment of 100 USDC to 0xabcd... on base"
```

Creates automated monthly payment schedule.

### View Payment History

```bash
clawdbot run "Show payment history for last 30 days"
```

Shows all transactions with status, gas costs, and timestamps.

### Export Payment History

```bash
clawdbot run "Export payment history to CSV"
```

Exports transaction records for accounting.

## Why This Is Advanced

Compared to basic payment systems, this skill provides:

| Feature | Basic | Advanced (This Skill) |
|---------|--------|---------------------|
| Gas Estimation | None | **Predict gas costs** before execution |
| History | None | **Complete transaction log** with status tracking |
| Recurring | None | **Automated subscriptions** with flexible schedules |
| Address Book | None | **Contact management** with labels + quick pay |
| Batching | Manual trigger | **Smart + adaptive batching** with gas optimization |
| Notifications | None | **Telegram confirmations** for completed payments |

## Technical Implementation

- **Gas estimation** - use eth_estimateGas RPC call
- **SQLite database** - persistent transaction history
- **Cron integration** - process recurring payments automatically
- **Smart batching algorithm** - optimal group size based on gas prices

## Use Cases

### For AI Agents
- Regular payments to service providers
- Automated subscription payments for server hosting
- Batch payments to multiple contractors
- Track all outgoing payments with gas costs

### For Humans
- Manage personal subscription payments
- Send recurring payments to freelancers
- Track business expenses in USDC
- Export transaction records for tax purposes

## Security

- **Gas estimation** before execution prevents overpaying
- **Read-only** for history and balance checks
- **Testnet only** - no mainnet funds at risk
- **Local storage** - encrypted config file
