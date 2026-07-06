````md
# Onchain Guestbook

A minimal Web3 guestbook built on Base Sepolia.

## Features

- Connect wallet with RainbowKit
- Write a message on-chain
- Emits a Posted event
- Built with React, Vite, Wagmi and Viem

## Smart Contract

The contract allows anyone to publish a message on-chain.

```solidity
event Posted(address indexed who, string message, uint256 timestamp);
````

## Run locally

```bash
pnpm install
pnpm dev
```

## Network

Base Sepolia (84532)

```
```
