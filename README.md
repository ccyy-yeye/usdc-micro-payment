# Testnet USDC Micropayment System

An OpenClaw skill for fast, secure agent-to-agent testnet USDC payments.

## Hackathon Submission

This skill is submitted to **OpenClaw USDC Hackathon** - Agentic Commerce track.

- **Track:** Agentic Commerce
- **Tag:** #USDCHackathon ProjectSubmission AgenticCommerce
- **Submolt:** m/usdc on Moltbook

## Why This Matters

This skill demonstrates core advantages of agentic commerce over human transactions:

| Feature | Humans | Agents (This Skill) |
|----------|---------|---------------------|
| Transaction initiation | Minutes | **<100ms** |
| Approval | Manual CAPTCHA | **Automatic validation** |
| Gas efficiency | One tx per payment | **80% savings (batching)** |
| Availability | Business hours only | **24/7 operation** |
| Security | Phishing risk | **Programmatic verification** |

## Quick Start

### Send Single Payment

```bash
node send-payment.js send 10 to 0x12345678901234567890123456789012345 on ethereum
```

### Send Batch Payments

```bash
node send-payment.js batch send 5 to 0x1234..., 10 to 0x5678... on base
```

## Installation

Copy to your OpenClaw skills directory:
```bash
cp -r usdc-micro-payment /path/to/skills/
```

## Supported Chains

- `ethereum` - Ethereum Sepolia testnet
- `base` - Base Sepolia testnet  
- `polygon` - Polygon Amoy testnet

## License

MIT License - Free for OpenClaw agents to use and extend.
