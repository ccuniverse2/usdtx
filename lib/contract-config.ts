export const USDTZ_CONTRACT_CONFIG = {
  name: "USDTz",
  symbol: "USDT",
  decimals: 6,
  maxSupply: "1000000000", // 1 billion
  initialSupply: "100000000", // 100 million initial

  // Contract features
  features: {
    pausable: true,
    blacklistable: true,
    mintable: true,
    burnable: true,
    transferFees: true,
    ownable: true,
  },

  // Reference USDT contract
  referenceContract: "0xdAC17F958D2ee523a2206206994597C13D831ec7",

  // Deployment networks
  networks: {
    mainnet: {
      chainId: 1,
      name: "Ethereum Mainnet",
      rpcUrl: "https://eth-mainnet.g.alchemy.com/v2/",
    },
    sepolia: {
      chainId: 11155111,
      name: "Sepolia Testnet",
      rpcUrl: "https://eth-sepolia.g.alchemy.com/v2/",
    },
  },
} as const

export const CONTRACT_ABI = [
  // ERC20 Standard Functions
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function transferFrom(address from, address to, uint256 amount) returns (bool)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function allowance(address owner, address spender) view returns (uint256)",

  // USDTz Specific Functions
  "function blacklist(address account)",
  "function unBlacklist(address account)",
  "function isBlacklisted(address account) view returns (bool)",
  "function destroyBlackFunds(address blacklistedUser)",
  "function issue(address to, uint256 amount)",
  "function redeem(address from, uint256 amount)",
  "function setTransferFee(uint256 newFee)",
  "function setFeeRecipient(address newRecipient)",
  "function pause()",
  "function unpause()",
  "function paused() view returns (bool)",
  "function owner() view returns (address)",
  "function transferOwnership(address newOwner)",
  "function remainingSupply() view returns (uint256)",

  // View Functions
  "function transferFee() view returns (uint256)",
  "function feeRecipient() view returns (address)",
  "function MAX_SUPPLY() view returns (uint256)",

  // Events
  "event Transfer(address indexed from, address indexed to, uint256 value)",
  "event Approval(address indexed owner, address indexed spender, uint256 value)",
  "event Blacklisted(address indexed account)",
  "event UnBlacklisted(address indexed account)",
  "event DestroyedBlackFunds(address indexed blacklistedUser, uint256 balance)",
  "event TransferFeeChanged(uint256 newFee)",
  "event FeeRecipientChanged(address indexed newRecipient)",
  "event Issue(address indexed to, uint256 amount)",
  "event Redeem(address indexed from, uint256 amount)",
  "event Paused(address account)",
  "event Unpaused(address account)",
] as const
