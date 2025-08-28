"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Send, ArrowUpDown, CheckCircle, AlertTriangle, Loader2, Copy, ExternalLink } from "lucide-react"
import { useAccount } from "wagmi"

interface TransactionHistory {
  hash: string
  type: "send" | "receive" | "approve"
  amount: string
  to: string
  from: string
  timestamp: Date
  status: "pending" | "confirmed" | "failed"
}

export function TokenTransfer() {
  const { address, isConnected } = useAccount()
  const [isLoading, setIsLoading] = useState(false)
  const [contractAddress, setContractAddress] = useState("")
  const [transferTo, setTransferTo] = useState("")
  const [transferAmount, setTransferAmount] = useState("")
  const [approveSpender, setApproveSpender] = useState("")
  const [approveAmount, setApproveAmount] = useState("")
  const [balance, setBalance] = useState("0")
  const [allowance, setAllowance] = useState("0")

  // Mock transaction history
  const [transactions] = useState<TransactionHistory[]>([
    {
      hash: "0x1234567890abcdef1234567890abcdef12345678",
      type: "send",
      amount: "1000.000000",
      to: "0x742d35Cc6634C0532925a3b8D4C9db96590c6C87",
      from: address || "",
      timestamp: new Date(Date.now() - 3600000),
      status: "confirmed",
    },
    {
      hash: "0xabcdef1234567890abcdef1234567890abcdef12",
      type: "receive",
      amount: "5000.000000",
      to: address || "",
      from: "0x8ba1f109551bD432803012645Hac136c22C57B",
      timestamp: new Date(Date.now() - 7200000),
      status: "confirmed",
    },
    {
      hash: "0x567890abcdef1234567890abcdef1234567890ab",
      type: "approve",
      amount: "10000.000000",
      to: "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984",
      from: address || "",
      timestamp: new Date(Date.now() - 10800000),
      status: "pending",
    },
  ])

  const handleTransfer = async () => {
    if (!transferTo || !transferAmount) return

    setIsLoading(true)
    try {
      // Simulate transfer transaction
      await new Promise((resolve) => setTimeout(resolve, 3000))

      // Reset form
      setTransferTo("")
      setTransferAmount("")

      // Update balance (mock)
      const currentBalance = Number.parseFloat(balance)
      const transferAmountNum = Number.parseFloat(transferAmount)
      setBalance((currentBalance - transferAmountNum).toString())
    } catch (error) {
      console.error("Transfer failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleApprove = async () => {
    if (!approveSpender || !approveAmount) return

    setIsLoading(true)
    try {
      // Simulate approve transaction
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Reset form
      setApproveSpender("")
      setApproveAmount("")
      setAllowance(approveAmount)
    } catch (error) {
      console.error("Approval failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCheckBalance = async () => {
    if (!contractAddress) return

    setIsLoading(true)
    try {
      // Simulate balance check
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock balance
      const mockBalance = (Math.random() * 10000).toFixed(6)
      setBalance(mockBalance)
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

  if (!isConnected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Token Transfer</CardTitle>
          <CardDescription>Send USDTz tokens to any ERC20 wallet</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>Please connect your wallet to transfer tokens.</AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Contract Connection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ArrowUpDown className="h-5 w-5" />
            Token Transfer
          </CardTitle>
          <CardDescription>Send USDTz tokens to any ERC20 compatible wallet</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="contract">USDTz Contract Address</Label>
            <div className="flex gap-2">
              <Input
                id="contract"
                placeholder="0x..."
                value={contractAddress}
                onChange={(e) => setContractAddress(e.target.value)}
                className="font-mono"
              />
              <Button onClick={handleCheckBalance} disabled={isLoading || !contractAddress} variant="outline">
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Check"}
              </Button>
            </div>
          </div>

          {balance !== "0" && (
            <div className="bg-muted p-4 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Your Balance:</span>
                <span className="font-mono font-medium">{balance} USDT</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="transfer" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="transfer">Transfer</TabsTrigger>
          <TabsTrigger value="approve">Approve</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="transfer" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Send Tokens</CardTitle>
              <CardDescription>Transfer USDTz to any Ethereum address</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="transferTo">Recipient Address</Label>
                <Input
                  id="transferTo"
                  placeholder="0x..."
                  value={transferTo}
                  onChange={(e) => setTransferTo(e.target.value)}
                  className="font-mono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="transferAmount">Amount (USDT)</Label>
                <Input
                  id="transferAmount"
                  placeholder="1000.000000"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                />
                {balance !== "0" && (
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Available: {balance} USDT</span>
                    <Button
                      variant="link"
                      size="sm"
                      className="h-auto p-0 text-xs"
                      onClick={() => setTransferAmount(balance)}
                    >
                      Use Max
                    </Button>
                  </div>
                )}
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Double-check the recipient address. Transactions cannot be reversed.
                </AlertDescription>
              </Alert>

              <Button
                onClick={handleTransfer}
                disabled={isLoading || !transferTo || !transferAmount || !contractAddress}
                className="w-full"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Tokens
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approve" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Approve Spending</CardTitle>
              <CardDescription>Allow another address to spend your tokens</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="approveSpender">Spender Address</Label>
                <Input
                  id="approveSpender"
                  placeholder="0x..."
                  value={approveSpender}
                  onChange={(e) => setApproveSpender(e.target.value)}
                  className="font-mono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="approveAmount">Allowance Amount (USDT)</Label>
                <Input
                  id="approveAmount"
                  placeholder="1000.000000"
                  value={approveAmount}
                  onChange={(e) => setApproveAmount(e.target.value)}
                />
              </div>

              {allowance !== "0" && (
                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Current Allowance:</span>
                    <span className="font-mono font-medium">{allowance} USDT</span>
                  </div>
                </div>
              )}

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Only approve trusted contracts and addresses. They can spend up to the approved amount.
                </AlertDescription>
              </Alert>

              <Button
                onClick={handleApprove}
                disabled={isLoading || !approveSpender || !approveAmount || !contractAddress}
                className="w-full"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Approving...
                  </>
                ) : (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Approve Spending
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Transaction History</CardTitle>
              <CardDescription>Your recent USDTz transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((tx, index) => (
                  <div key={index} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={tx.type === "send" ? "destructive" : tx.type === "receive" ? "default" : "secondary"}
                        >
                          {tx.type === "send" ? "Sent" : tx.type === "receive" ? "Received" : "Approved"}
                        </Badge>
                        <Badge
                          variant={
                            tx.status === "confirmed"
                              ? "default"
                              : tx.status === "pending"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {tx.status}
                        </Badge>
                      </div>
                      <span className="font-mono font-medium">
                        {tx.type === "send" ? "-" : tx.type === "receive" ? "+" : ""}
                        {tx.amount} USDT
                      </span>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          {tx.type === "send" ? "To:" : tx.type === "receive" ? "From:" : "Spender:"}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono">{formatAddress(tx.type === "receive" ? tx.from : tx.to)}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-auto p-1"
                            onClick={() => copyToClipboard(tx.type === "receive" ? tx.from : tx.to)}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Hash:</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono">{formatAddress(tx.hash)}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-auto p-1"
                            onClick={() => copyToClipboard(tx.hash)}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-auto p-1" asChild>
                            <a href={`https://etherscan.io/tx/${tx.hash}`} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </Button>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Time:</span>
                        <span>{tx.timestamp.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
