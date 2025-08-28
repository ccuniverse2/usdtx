"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Shield, ExternalLink, CheckCircle, Loader2 } from "lucide-react"

export function ContractVerification() {
  const [contractAddress, setContractAddress] = useState("")
  const [isVerifying, setIsVerifying] = useState(false)
  const [isVerified, setIsVerified] = useState(false)

  const handleVerify = async () => {
    if (!contractAddress) return

    setIsVerifying(true)
    try {
      // Simulate verification process
      await new Promise((resolve) => setTimeout(resolve, 3000))
      setIsVerified(true)
    } catch (error) {
      console.error("Verification failed:", error)
    } finally {
      setIsVerifying(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const verificationData = {
    contractName: "USDTz",
    compilerVersion: "v0.8.19+commit.7dd6d404",
    optimization: "Yes (200 runs)",
    evmVersion: "default",
    license: "MIT",
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Contract Verification
        </CardTitle>
        <CardDescription>Verify your USDTz contract on Etherscan for transparency</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="contractAddr">Contract Address</Label>
          <Input
            id="contractAddr"
            placeholder="0x..."
            value={contractAddress}
            onChange={(e) => setContractAddress(e.target.value)}
            className="font-mono"
          />
        </div>

        {isVerified ? (
          <div className="space-y-4">
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>Contract successfully verified on Etherscan!</AlertDescription>
            </Alert>

            <div className="bg-muted p-4 rounded-lg space-y-3">
              <h4 className="font-medium">Verification Details</h4>
              <div className="grid gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Contract Name:</span>
                  <span>{verificationData.contractName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Compiler Version:</span>
                  <span className="font-mono text-xs">{verificationData.compilerVersion}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Optimization:</span>
                  <span>{verificationData.optimization}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">License:</span>
                  <Badge variant="secondary">{verificationData.license}</Badge>
                </div>
              </div>
            </div>

            <Button variant="outline" className="w-full bg-transparent" asChild>
              <a
                href={`https://etherscan.io/address/${contractAddress}#code`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <ExternalLink className="h-4 w-4" />
                View Verified Contract on Etherscan
              </a>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-muted p-4 rounded-lg space-y-3">
              <h4 className="font-medium">Verification Parameters</h4>
              <div className="grid gap-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Contract Name:</span>
                  <span>{verificationData.contractName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Compiler Version:</span>
                  <span className="font-mono text-xs">{verificationData.compilerVersion}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Optimization:</span>
                  <span>{verificationData.optimization}</span>
                </div>
              </div>
            </div>

            <Alert>
              <AlertDescription>
                Contract verification makes your source code publicly available and proves that the deployed bytecode
                matches your source code.
              </AlertDescription>
            </Alert>

            <Button onClick={handleVerify} disabled={isVerifying || !contractAddress} className="w-full">
              {isVerifying ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Verifying Contract...
                </>
              ) : (
                <>
                  <Shield className="mr-2 h-4 w-4" />
                  Verify Contract
                </>
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
