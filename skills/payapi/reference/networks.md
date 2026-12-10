# Networks and USDC Contracts

PayAPI Market listings are paid in USDC. The site-wide payment networks are **Base**, **Solana**, **Algorand** and **Polygon**.

- **PayAPI's own house agents** offer all four in their 402 challenge (Base first).
- **Third-party listings** choose their own networks. Most use Base; some use Solana, Algorand or other chains. Each listing's `networks[]` shows every advertised network and whether that network was settlement-verified.

Always take the network, asset, amount and payTo from the live 402 challenge, and check them against the table below.

## Canonical USDC (Circle-native)

| Network | CAIP-2 ID | USDC contract / asset | Explorer |
|---------|-----------|-----------------------|----------|
| Base | `eip155:8453` | `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` | https://basescan.org |
| Solana | `solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp` | `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v` | https://explorer.solana.com |
| Algorand | `algorand:wGHE2Pwdvd7S12BL5FaOP20EGYesN73k` | ASA `31566704` | https://allo.info |
| Polygon | `eip155:137` | `0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359` | https://polygonscan.com |

Bridged USDC.e on Polygon is not the same asset and is not offered by PayAPI's house agents. Reject any challenge whose `asset` is not the canonical USDC for its network.

## Amounts

USDC has **6 decimals** on all four networks, and `amount` in a challenge is in atomic units:

- $0.02 = `20000`
- $0.10 = `100000`
- $0.12 = `120000`
- $1.00 = `1000000`

```javascript
// Compare in atomic units with BigInt; avoid floating point.
const overCap = BigInt(accept.amount) > 100000n; // $0.10 cap
```

## Payment schemes (x402 "exact")

- **Base and Polygon (EVM):** the buyer signs an EIP-3009 `transferWithAuthorization` for USDC. A facilitator submits it, so the buyer needs no ETH or POL for gas.
- **Solana:** the buyer signs a USDC SPL transfer. The challenge's `extra.feePayer` names the account that pays the network fee.
- **Algorand:** the buyer signs a USDC ASA transfer. The buyer's account must be opted in to ASA `31566704`. If the challenge has no fee payer, the buyer pays the small ALGO fee.

## Address formats

- **Base / Polygon:** `0x` + 40 hex characters. Case-insensitive.
- **Solana:** base58 public key, 32 to 44 characters. Case-sensitive.
- **Algorand:** 58-character base32 address. Case-sensitive.

Addresses are not interchangeable between chain families. Pay only the `payTo` in the entry for the network you chose.

## Verification scope

PayAPI Market settlement-verifies a listing by paying for one of its routes. A network shown in `networks[]` with `settlement_verified: false` has not been tested by PayAPI. Validate it yourself before relying on it.

## x402 client libraries

- **TypeScript:** `@x402/fetch` or `@x402/axios`, with `@x402/evm` (Base, Polygon), `@x402/svm` (Solana) or `@x402/avm` (Algorand). Source: https://github.com/x402-foundation/x402/tree/main/typescript
- **Python:** `x402` on PyPI. Source: https://github.com/x402-foundation/x402/tree/main/python

## Further reading

- x402 protocol: https://github.com/x402-foundation/x402
- EIP-3009: https://eips.ethereum.org/EIPS/eip-3009

---

**Last updated:** 2026-11-17
