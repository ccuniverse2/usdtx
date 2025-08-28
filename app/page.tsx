"use client"

import { WalletConnectButton } from "@/components/wallet-connect-button"
import { ContractDeployment } from "@/components/contract-deployment"
import { ContractVerification } from "@/components/contract-verification"
import { TokenManagement } from "@/components/token-management"
import { TokenInfo } from "@/components/token-info"
import { TokenTransfer } from "@/components/token-transfer"
import { BalanceChecker } from "@/components/balance-checker"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAccount, useChainId } from "wagmi"
import { mainnet } from "wagmi/chains"

export default function HomePage() {
  const { isConnected, address } = useAccount()
  const chainId = useChainId()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">U</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">USDTz DApp</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Professional ERC20 Token Management Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {chainId === mainnet.id && (
              <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                Mainnet
              </Badge>
            )}
            {chainId !== mainnet.id && chainId && <Badge variant="secondary">Chain ID: {chainId}</Badge>}
            <WalletConnectButton />
          </div>
        </header>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="deploy">Deploy</TabsTrigger>
            <TabsTrigger value="verify">Verify</TabsTrigger>
            <TabsTrigger value="transfer">Transfer</TabsTrigger>
            <TabsTrigger value="manage">Manage</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Connection Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"}`} />
                  Wallet Status
                </CardTitle>
                <CardDescription>{isConnected ? "Connected to wallet" : "No wallet connected"}</CardDescription>
              </CardHeader>
              <CardContent>
                {isConnected && address && (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Address:</p>
                    <p className="font-mono text-sm bg-gray-100 dark:bg-gray-800 p-2 rounded">{address}</p>
                  </div>
                )}
                {!isConnected && (
                  <div className="text-center space-y-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Connect your wallet to get started with USDTz token management.
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      Supported wallets: MetaMask, Trust Wallet, WalletConnect, and Coinbase Wallet
                    </p>
                    <WalletConnectButton />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Token Information Grid */}
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>USDTz Token</CardTitle>
                  <CardDescription>ERC20 Token Information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Name:</span>
                    <span className="font-medium">USDTz</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Symbol:</span>
                    <span className="font-medium">USDT</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Max Supply:</span>
                    <span className="font-medium">1,000,000,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Decimals:</span>
                    <span className="font-medium">6</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Network</CardTitle>
                  <CardDescription>Blockchain Information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Target Chain:</span>
                    <span className="font-medium">Ethereum Mainnet</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Chain ID:</span>
                    <span className="font-medium">1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Reference:</span>
                    <span className="font-mono text-xs">0xdAC17F958D2ee523a2206206994597C13D831ec7</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Features</CardTitle>
                  <CardDescription>Contract Capabilities</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="secondary" className="text-xs">
                      Pausable
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Blacklistable
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Mintable
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Burnable
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Transfer Fees
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Ownable
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                    Full USDT compatibility with enhanced security features
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="deploy">
            <ContractDeployment />
          </TabsContent>

          <TabsContent value="verify">
            <ContractVerification />
          </TabsContent>

          <TabsContent value="transfer" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <div>
                <TokenTransfer />
              </div>
              <div>
                <BalanceChecker />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="manage">
            <div className="space-y-6">
              <TokenManagement />
            </div>
          </TabsContent>

          <TabsContent value="analytics">
            <TokenInfo />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
