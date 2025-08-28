"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Coins, TrendingUp, Shield, Pause, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

interface TokenInfoProps {
  contractAddress?: string
}

export function TokenInfo({ contractAddress }: TokenInfoProps) {
  // Mock data - in real app, this would come from contract calls
  const tokenData = {
    totalSupply: "150,000,000",
    maxSupply: "1,000,000,000",
    holders: "1,247",
    transfers: "5,892",
    isPaused: false,
    blacklistedAddresses: 3,
    transferFee: "0%",
    owner: "0x742d35Cc6634C0532925a3b8D4C9db96590c6C87",
  }

  const supplyPercentage = (150000000 / 1000000000) * 100

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Coins className="h-5 w-5" />
            Token Statistics
          </CardTitle>
          <CardDescription>Current USDTz token metrics</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Total Supply:</span>
              <span className="font-medium">{tokenData.totalSupply} USDT</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Max Supply:</span>
              <span className="font-medium">{tokenData.maxSupply} USDT</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Supply Progress:</span>
                <span>{supplyPercentage.toFixed(1)}%</span>
              </div>
              <Progress value={supplyPercentage} className="h-2" />
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Token Holders:</span>
              <span className="font-medium">{tokenData.holders}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Total Transfers:</span>
              <span className="font-medium">{tokenData.transfers}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Transfer Fee:</span>
              <span className="font-medium">{tokenData.transferFee}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Contract Status
          </CardTitle>
          <CardDescription>Security and operational status</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Contract Status:</span>
              <Badge variant={tokenData.isPaused ? "destructive" : "default"}>
                {tokenData.isPaused ? (
                  <>
                    <Pause className="mr-1 h-3 w-3" />
                    Paused
                  </>
                ) : (
                  <>
                    <TrendingUp className="mr-1 h-3 w-3" />
                    Active
                  </>
                )}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Blacklisted Addresses:</span>
              <span className="font-medium">{tokenData.blacklistedAddresses}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Contract Owner:</span>
              <span className="font-mono text-xs">{tokenData.owner.slice(0, 10)}...</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <h4 className="text-sm font-medium">Features Enabled:</h4>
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
            </div>
          </div>

          {contractAddress && (
            <>
              <Separator />
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <a
                  href={`https://etherscan.io/address/${contractAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  View on Etherscan
                </a>
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
