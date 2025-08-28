"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Coins, Flame, Shield, Pause, Play, Settings, AlertTriangle, CheckCircle, Loader2 } from "lucide-react"
import { useAccount } from "wagmi"

export function TokenManagement() {
  const { address, isConnected } = useAccount()
  const [isLoading, setIsLoading] = useState(false)
  const [contractAddress, setContractAddress] = useState("")
  const [mintAmount, setMintAmount] = useState("")
  const [mintTo, setMintTo] = useState("")
  const [burnAmount, setBurnAmount] = useState("")
  const [burnFrom, setBurnFrom] = useState("")
  const [blacklistAddress, setBlacklistAddress] = useState("")
  const [transferFee, setTransferFee] = useState("")

  const handleMint = async () => {
    setIsLoading(true)
    // Simulate transaction
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
    setMintAmount("")
    setMintTo("")
  }

  const handleBurn = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
    setBurnAmount("")
    setBurnFrom("")
  }

  const handleBlacklist = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    setBlacklistAddress("")
  }

  if (!isConnected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Token Management</CardTitle>
          <CardDescription>Manage your USDTz token contract</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>Please connect your wallet to manage tokens.</AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Token Management
        </CardTitle>
        <CardDescription>Manage your deployed USDTz contract</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="contract">Contract Address</Label>
          <Input
            id="contract"
            placeholder="0x..."
            value={contractAddress}
            onChange={(e) => setContractAddress(e.target.value)}
            className="font-mono"
          />
        </div>

        <Tabs defaultValue="mint" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="mint">Mint</TabsTrigger>
            <TabsTrigger value="burn">Burn</TabsTrigger>
            <TabsTrigger value="blacklist">Blacklist</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="mint" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="mintTo">Mint To Address</Label>
                <Input
                  id="mintTo"
                  placeholder="0x..."
                  value={mintTo}
                  onChange={(e) => setMintTo(e.target.value)}
                  className="font-mono"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mintAmount">Amount (USDT)</Label>
                <Input
                  id="mintAmount"
                  placeholder="1000000"
                  value={mintAmount}
                  onChange={(e) => setMintAmount(e.target.value)}
                />
              </div>
              <Button onClick={handleMint} disabled={isLoading || !mintTo || !mintAmount} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Minting...
                  </>
                ) : (
                  <>
                    <Coins className="mr-2 h-4 w-4" />
                    Mint Tokens
                  </>
                )}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="burn" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="burnFrom">Burn From Address</Label>
                <Input
                  id="burnFrom"
                  placeholder="0x..."
                  value={burnFrom}
                  onChange={(e) => setBurnFrom(e.target.value)}
                  className="font-mono"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="burnAmount">Amount (USDT)</Label>
                <Input
                  id="burnAmount"
                  placeholder="1000000"
                  value={burnAmount}
                  onChange={(e) => setBurnAmount(e.target.value)}
                />
              </div>
              <Button
                onClick={handleBurn}
                disabled={isLoading || !burnFrom || !burnAmount}
                variant="destructive"
                className="w-full"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Burning...
                  </>
                ) : (
                  <>
                    <Flame className="mr-2 h-4 w-4" />
                    Burn Tokens
                  </>
                )}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="blacklist" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="blacklistAddr">Address to Blacklist</Label>
                <Input
                  id="blacklistAddr"
                  placeholder="0x..."
                  value={blacklistAddress}
                  onChange={(e) => setBlacklistAddress(e.target.value)}
                  className="font-mono"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleBlacklist}
                  disabled={isLoading || !blacklistAddress}
                  variant="destructive"
                  className="flex-1"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Shield className="mr-2 h-4 w-4" />
                      Blacklist
                    </>
                  )}
                </Button>
                <Button
                  onClick={handleBlacklist}
                  disabled={isLoading || !blacklistAddress}
                  variant="outline"
                  className="flex-1 bg-transparent"
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Unblacklist
                </Button>
              </div>
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>Blacklisted addresses cannot send tokens but can receive them.</AlertDescription>
              </Alert>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="transferFee">Transfer Fee (basis points)</Label>
                <Input
                  id="transferFee"
                  placeholder="0 (0% fee)"
                  value={transferFee}
                  onChange={(e) => setTransferFee(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">100 = 1%, 1000 = 10% (max)</p>
              </div>

              <Separator />

              <div className="flex gap-2">
                <Button variant="destructive" className="flex-1">
                  <Pause className="mr-2 h-4 w-4" />
                  Pause Contract
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  <Play className="mr-2 h-4 w-4" />
                  Unpause Contract
                </Button>
              </div>

              <Button disabled={isLoading || !transferFee} className="w-full">
                <Settings className="mr-2 h-4 w-4" />
                Update Transfer Fee
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
