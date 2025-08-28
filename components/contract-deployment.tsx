"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Loader2, Rocket, AlertTriangle, CheckCircle, ExternalLink, Copy } from "lucide-react"
import { useAccount, useChainId, usePublicClient, useWalletClient, useSwitchChain } from "wagmi"
import { mainnet, sepolia } from "wagmi/chains"
import { parseEther, formatEther } from "viem"
import { getDeploymentBytecode, estimateDeploymentGas, type DeploymentEstimate } from "@/lib/deployment-utils"

interface DeploymentResult {
  contractAddress: string
  transactionHash: string
  blockNumber: number
  gasUsed: string
  deploymentCost: string
  network: string
}

export function ContractDeployment() {
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  const publicClient = usePublicClient()
  const { data: walletClient } = useWalletClient()
  const { switchChain } = useSwitchChain()

  const [isDeploying, setIsDeploying] = useState(false)
  const [deploymentStep, setDeploymentStep] = useState(0)
  const [deploymentResult, setDeploymentResult] = useState<DeploymentResult | null>(null)
  const [gasPrice, setGasPrice] = useState("")
  const [network, setNetwork] = useState<"mainnet" | "sepolia">("sepolia")
  const [gasEstimate, setGasEstimate] = useState<DeploymentEstimate | null>(null)
  const [isEstimating, setIsEstimating] = useState(false)

  const targetChainId = network === "mainnet" ? mainnet.id : sepolia.id
  const isCorrectNetwork = chainId === targetChainId

  // Estimate gas when parameters change
  useEffect(() => {
    if (address && publicClient && isCorrectNetwork) {
      handleEstimateGas()
    }
  }, [address, network, gasPrice, publicClient, isCorrectNetwork])

  const handleEstimateGas = async () => {
    if (!address || !publicClient) return

    setIsEstimating(true)
    try {
      const estimate = await estimateDeploymentGas(publicClient, {
        initialOwner: address,
        network,
        gasPrice: gasPrice ? parseEther(gasPrice) / BigInt(1e9) : undefined,
      })
      setGasEstimate(estimate)
    } catch (error) {
      console.error("Gas estimation failed:", error)
    } finally {
      setIsEstimating(false)
    }
  }

  const handleSwitchNetwork = async () => {
    try {
      await switchChain({ chainId: targetChainId })
    } catch (error) {
      console.error("Network switch failed:", error)
    }
  }

  const handleDeploy = async () => {
    if (!address || !walletClient || !publicClient) return

    setIsDeploying(true)
    setDeploymentStep(0)

    try {
      // Step 1: Prepare deployment
      setDeploymentStep(1)
      const bytecode = getDeploymentBytecode(address)

      // Step 2: Send transaction
      setDeploymentStep(2)
      const hash = await walletClient.deployContract({
        abi: [],
        bytecode,
        args: [address],
        account: address,
        gas: gasEstimate?.gasEstimate,
        gasPrice: gasPrice ? parseEther(gasPrice) / BigInt(1e9) : undefined,
      })

      // Step 3: Wait for confirmation
      setDeploymentStep(3)
      const receipt = await publicClient.waitForTransactionReceipt({ hash })

      // Step 4: Complete
      setDeploymentStep(4)
      const result: DeploymentResult = {
        contractAddress: receipt.contractAddress || "",
        transactionHash: hash,
        blockNumber: Number(receipt.blockNumber),
        gasUsed: receipt.gasUsed.toString(),
        deploymentCost: formatEther(receipt.gasUsed * (receipt.effectiveGasPrice || BigInt(0))),
        network: network === "mainnet" ? "Ethereum Mainnet" : "Sepolia Testnet",
      }

      setDeploymentResult(result)
    } catch (error) {
      console.error("Deployment failed:", error)
    } finally {
      setIsDeploying(false)
      setDeploymentStep(0)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const getStepText = (step: number) => {
    switch (step) {
      case 1:
        return "Preparing deployment..."
      case 2:
        return "Sending transaction..."
      case 3:
        return "Waiting for confirmation..."
      case 4:
        return "Deployment complete!"
      default:
        return "Ready to deploy"
    }
  }

  if (!isConnected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Rocket className="h-5 w-5" />
            Deploy USDTz Contract
          </CardTitle>
          <CardDescription>Deploy your USDTz token contract to Ethereum</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>Please connect your wallet to deploy the contract.</AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    )
  }

  if (deploymentResult) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            Contract Deployed Successfully
          </CardTitle>
          <CardDescription>Your USDTz contract is now live on {deploymentResult.network}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Contract Address:</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm">{deploymentResult.contractAddress}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-1"
                  onClick={() => copyToClipboard(deploymentResult.contractAddress)}
                >
                  <Copy className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="sm" className="h-auto p-1" asChild>
                  <a
                    href={`https://${network === "mainnet" ? "" : "sepolia."}etherscan.io/address/${deploymentResult.contractAddress}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Transaction Hash:</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm">{deploymentResult.transactionHash.slice(0, 10)}...</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-1"
                  onClick={() => copyToClipboard(deploymentResult.transactionHash)}
                >
                  <Copy className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="sm" className="h-auto p-1" asChild>
                  <a
                    href={`https://${network === "mainnet" ? "" : "sepolia."}etherscan.io/tx/${deploymentResult.transactionHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Block Number:</span>
              <span className="font-mono text-sm">{deploymentResult.blockNumber.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Gas Used:</span>
              <span className="font-mono text-sm">{Number(deploymentResult.gasUsed).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Deployment Cost:</span>
              <span className="font-mono text-sm">{deploymentResult.deploymentCost} ETH</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <h4 className="font-medium text-sm">Next Steps:</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Verify your contract on Etherscan for transparency</li>
              <li>• Add the contract address to the Transfer tab</li>
              <li>• Start minting tokens using the Manage tab</li>
              <li>• Configure transfer fees and other settings</li>
            </ul>
          </div>

          <Button onClick={() => setDeploymentResult(null)} variant="outline" className="w-full">
            Deploy Another Contract
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Rocket className="h-5 w-5" />
          Deploy USDTz Contract
        </CardTitle>
        <CardDescription>Deploy your USDTz token contract to Ethereum</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!isCorrectNetwork && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription className="flex items-center justify-between">
              <span>Please switch to {network === "mainnet" ? "Ethereum Mainnet" : "Sepolia Testnet"}</span>
              <Button onClick={handleSwitchNetwork} size="sm" variant="outline">
                Switch Network
              </Button>
            </AlertDescription>
          </Alert>
        )}

        <div className="grid gap-4">
          <div className="space-y-2">
            <Label htmlFor="network">Network</Label>
            <Select value={network} onValueChange={(value: "mainnet" | "sepolia") => setNetwork(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sepolia">Sepolia Testnet (Recommended)</SelectItem>
                <SelectItem value="mainnet">Ethereum Mainnet</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="owner">Contract Owner</Label>
            <Input id="owner" value={address || ""} disabled className="font-mono text-sm" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="gasPrice">Gas Price (Gwei) - Optional</Label>
            <Input id="gasPrice" placeholder="Auto" value={gasPrice} onChange={(e) => setGasPrice(e.target.value)} />
          </div>

          {gasEstimate && (
            <div className="bg-muted p-4 rounded-lg space-y-2">
              <h4 className="font-medium text-sm">Deployment Estimate</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>Gas Estimate: {gasEstimate.gasEstimate.toLocaleString()}</div>
                <div>Cost: {gasEstimate.gasCost} ETH</div>
                <div>USD Value: ${gasEstimate.gasCostUSD}</div>
                <div>Total: {gasEstimate.totalCost} ETH</div>
              </div>
              {isEstimating && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Updating estimate...
                </div>
              )}
            </div>
          )}

          <div className="bg-muted p-4 rounded-lg space-y-2">
            <h4 className="font-medium">Contract Details</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>Name: USDTz</div>
              <div>Symbol: USDT</div>
              <div>Decimals: 6</div>
              <div>Max Supply: 1B</div>
              <div>Initial Supply: 100M</div>
              <div>Features: Pausable, Blacklistable</div>
            </div>
          </div>

          {isDeploying && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Deployment Progress</span>
                <span>{Math.round((deploymentStep / 4) * 100)}%</span>
              </div>
              <Progress value={(deploymentStep / 4) * 100} className="h-2" />
              <p className="text-sm text-muted-foreground">{getStepText(deploymentStep)}</p>
            </div>
          )}

          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              {network === "mainnet"
                ? "You are deploying to Ethereum Mainnet. This will cost real ETH and cannot be undone."
                : "You are deploying to Sepolia Testnet. Use test ETH only. Get testnet ETH from a faucet."}
            </AlertDescription>
          </Alert>
        </div>

        <Button onClick={handleDeploy} disabled={isDeploying || !address || !isCorrectNetwork} className="w-full">
          {isDeploying ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Deploying Contract...
            </>
          ) : (
            <>
              <Rocket className="mr-2 h-4 w-4" />
              Deploy Contract
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
