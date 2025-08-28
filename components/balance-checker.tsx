"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Wallet, Search, ExternalLink, Copy, Loader2 } from "lucide-react"
import { useAccount } from "wagmi"

interface BalanceInfo {
  address: string
  balance: string
  isBlacklisted: boolean
  allowances: Array<{
    spender: string
    amount: string
  }>
}

export function BalanceChecker() {
  const { isConnected } = useAccount()
  const [isLoading, setIsLoading] = useState(false)
  const [contractAddress, setContractAddress] = useState("")
  const [checkAddress, setCheckAddress] = useState("")
  const [balanceInfo, setBalanceInfo] = useState<BalanceInfo | null>(null)

  const handleCheckBalance = async () => {
    if (!contractAddress || !checkAddress) return

    setIsLoading(true)
    try {
      // Simulate balance check
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const mockBalanceInfo: BalanceInfo = {
        address: checkAddress,
        balance: (Math.random() * 50000).toFixed(6),
        isBlacklisted: Math.random() > 0.8, // 20% chance of being blacklisted
        allowances: [
          {
            spender: "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984",
            amount: "10000.000000",
          },
          {
            spender: "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D",
            amount: "5000.000000",
          },
        ],
      }

      setBalanceInfo(mockBalanceInfo)
    } catch (error) {
      console.error("Balance check failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Balance Checker
        </CardTitle>
        <CardDescription>Check USDTz balance and allowances for any address</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="contractAddr">USDTz Contract Address</Label>
            <Input
              id="contractAddr"
              placeholder="0x..."
              value={contractAddress}
              onChange={(e) => setContractAddress(e.target.value)}
              className="font-mono"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="checkAddr">Address to Check</Label>
            <Input
              id="checkAddr"
              placeholder="0x..."
              value={checkAddress}
              onChange={(e) => setCheckAddress(e.target.value)}
              className="font-mono"
            />
          </div>

          <Button
            onClick={handleCheckBalance}
            disabled={isLoading || !contractAddress || !checkAddress}
            className="w-full"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Checking...
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Check Balance
              </>
            )}
          </Button>
        </div>

        {balanceInfo && (
          <div className="space-y-4 pt-4 border-t">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Address:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm">{formatAddress(balanceInfo.address)}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-1"
                    onClick={() => copyToClipboard(balanceInfo.address)}
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-auto p-1" asChild>
                    <a
                      href={`https://etherscan.io/address/${balanceInfo.address}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Balance:</span>
                <span className="font-mono font-medium text-lg">{balanceInfo.balance} USDT</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status:</span>
                <Badge variant={balanceInfo.isBlacklisted ? "destructive" : "default"}>
                  {balanceInfo.isBlacklisted ? "Blacklisted" : "Active"}
                </Badge>
              </div>
            </div>

            {balanceInfo.isBlacklisted && (
              <Alert>
                <AlertDescription>
                  This address is blacklisted and cannot send tokens, but can still receive them.
                </AlertDescription>
              </Alert>
            )}

            {balanceInfo.allowances.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-medium text-sm">Active Allowances:</h4>
                <div className="space-y-2">
                  {balanceInfo.allowances.map((allowance, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm">{formatAddress(allowance.spender)}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-auto p-1"
                          onClick={() => copyToClipboard(allowance.spender)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                      <span className="font-mono text-sm">{allowance.amount} USDT</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
