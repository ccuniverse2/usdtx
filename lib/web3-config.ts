import { createConfig, http } from "wagmi"
import { mainnet, sepolia } from "wagmi/chains"
import { coinbaseWallet, injected, walletConnect } from "wagmi/connectors"

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "demo-project-id"

export const config = createConfig({
  chains: [mainnet, sepolia],
  connectors: [
    injected({
      target: "metaMask",
    }),
    injected({
      target: {
        id: "trustWallet",
        name: "Trust Wallet",
        provider: () => {
          if (typeof window === "undefined") return undefined
          // Trust Wallet injects into window.trustwallet or window.ethereum
          return (window as any).trustwallet?.ethereum || (window as any).trustWallet?.ethereum
        },
      },
    }),
    walletConnect({
      projectId,
      metadata: {
        name: "USDTz DApp",
        description: "USDTz Token Management DApp",
        url: typeof window !== "undefined" ? window.location.origin : "https://usdtz-dapp.vercel.app",
        icons: [
          typeof window !== "undefined"
            ? `${window.location.origin}/icon.png`
            : "https://usdtz-dapp.vercel.app/icon.png",
        ],
      },
    }),
    coinbaseWallet({
      appName: "USDTz DApp",
      appLogoUrl:
        typeof window !== "undefined" ? `${window.location.origin}/icon.png` : "https://usdtz-dapp.vercel.app/icon.png",
    }),
  ],
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http(),
  },
})

declare module "wagmi" {
  interface Register {
    config: typeof config
  }
}
