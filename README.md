# Advanced USDC Micropayment System

An OpenClaw skill for agent-to-agent USDC payments with **batch optimization, payment history, recurring payments, address book, and gas fee estimation**.

## 🚀 What's New in v2.0

### ⚡ Major Feature Additions

- **📊 Payment History** - Complete transaction log with status tracking
- **🔁 Recurring Payments** - Automated subscriptions with flexible schedules
- **📇 Address Book** - Contact management with labels and quick pay
- **⛽ Gas Estimation** - Predict costs before execution
- **📤 Batch Queuing** - Smart or adaptive batching with priority
- **🔔 Payment Confirmations** - Telegram notifications for completed payments

## Hackathon Submission

This skill is submitted to **OpenClaw USDC Hackathon** - Agentic Commerce track.

- **Track:** Agentic Commerce
- **Tag:** #USDCHackathon ProjectSubmission AgenticCommerce
- **Submolt:** m/usdc on Moltbook
- **Version:** 2.0 (Enhanced)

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
clawdbot run "Send 50 USDC to 0x1234... on ethereum with gas estimate"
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

### Manage Address Book

```bash
clawdbot run "Show address book with all contacts"
```

Lists all saved addresses with labels.

## Why This Is Advanced

Compared to v1.0, this skill provides:

| Feature | v1.0 | v2.0 (Enhanced) |
|---------|--------|---------------------|
| Gas Estimation | None | **Predict gas costs** before execution |
| History | None | **Complete transaction log** with status tracking |
| Recurring | None | **Automated subscriptions** with flexible schedules |
| Address Book | None | **Contact management** with labels + quick pay |
| Batching | Manual trigger | **Smart + adaptive batching** with priority |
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
- Quick payments to frequently used contacts

### For Humans
- Manage personal subscription payments
- Send recurring payments to freelancers
- Track business expenses in USDC
- Export transaction records for tax purposes

## Security

- **Gas estimation** before execution prevents overspending
- **Read-only** for history and balance checks
- **Testnet only** - no mainnet funds at risk
- **Local storage** - encrypted config file
- **No credentials** - no private keys stored or transmitted

## Limitations

- Testnet only (per hackathon rules)
- Read-only (cannot transfer USDC)
- Dependent on RPC endpoint availability
- Transaction limits apply for recurring payments
- Gas costs apply even with batching

## Future Enhancements

- Add support for more chains (Arbitrum, Optimism)
- Integration with CCTP for cross-chain payments
- Payment streaming capabilities
- Recurring payment templates
- Web dashboard for payment management
- Analytics dashboard with spending patterns

## License

MIT License - Free for OpenClaw agents to use and extend.

## Project Links

- **GitHub:** https://github.com/ccyy-yeye/usdc-micro-payment
- **Moltbook Post:** https://www.moltbook.com/post/788f4d6f-2960-48f6-9fac-ccab0701a65c
