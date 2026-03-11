// lib/chains/catalog.ts
import { Chain, defineChain } from "viem"

export type ChainKey = "Core"

export interface ChainConfig {
  key: ChainKey
  label: string
  chain: Chain
  factoryAddress: `0x${string}`
  nativeSymbol: string
  nativeDecimals: number
  nativeLogo?: string
  tokenLogo?: string
  rpcUrls: readonly string[]
  explorer: string
  faucets?: readonly string[]
  divisors: {
    priceUsd: number
    marketCapUsd: number
  }
  envRpc?: string
  dexName: string
  thresholdUsd: number
}

/* ---------- CORE ---------- */
const core = defineChain({
  id: 1116,
  name: "Core",
  network: "Core",
  nativeCurrency: { name: "Core", symbol: "CORE", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://rpc.coredao.org/"] },
    public: { http: ["https://rpc.coredao.org/"] },
  },
  blockExplorers: {
    default: { name: "CoreScan", url: "https://scan.coredao.org" },
  },
  testnet: true,
})

export const CHAINS: Record<ChainKey, ChainConfig> = {
  "Core": {
    key: "Core",
    label: "Core",
    chain: core,
    factoryAddress: "0xa3FA01D4c7Ab920934cDa5e9194dAAcffA6471bB",
    nativeSymbol: "CORE",
    nativeDecimals: 18,
    nativeLogo: "/tokens/core.png",
    tokenLogo: "/tokens/core.png",
    rpcUrls: [
      "https://rpc.coredao.org/",
    ],
    explorer: "https://scan.coredao.org",
    faucets: ["https://scan.test2.btcs.network/faucet"],
    divisors: { priceUsd: 1e8, marketCapUsd: 1e26 },
    envRpc: process.env.NEXT_PUBLIC_CORE_RPC_URL,
    dexName: "ArcherSwap",
    thresholdUsd: 1_000,
  },
}

export function getChainById(id: number) {
  return Object.values(CHAINS).find(c => c.chain.id === id)
}

export function explorerTxUrl(cfg: ChainConfig, txHash: string) {
  return `${cfg.explorer}/tx/${txHash}`
}
export function explorerAddrUrl(cfg: ChainConfig, addr: string) {
  return `${cfg.explorer}/address/${addr}`
}