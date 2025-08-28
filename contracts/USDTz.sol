// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

/**
 * @title USDTz Token
 * @dev ERC20 Token that clones USDT functionality
 * Features: Pausable, Blacklistable, Mintable, Transfer Fees
 */
contract USDTz is ERC20, Ownable, Pausable {
    uint8 private _decimals = 6;
    uint256 public constant MAX_SUPPLY = 1000000000 * 10**6; // 1 billion tokens with 6 decimals
    
    // Blacklist functionality
    mapping(address => bool) public blacklisted;
    
    // Transfer fee functionality
    uint256 public transferFee = 0; // Fee in basis points (0 = no fee)
    uint256 public constant MAX_FEE = 1000; // Maximum 10% fee
    address public feeRecipient;
    
    // Events
    event Blacklisted(address indexed account);
    event UnBlacklisted(address indexed account);
    event DestroyedBlackFunds(address indexed blacklistedUser, uint256 balance);
    event TransferFeeChanged(uint256 newFee);
    event FeeRecipientChanged(address indexed newRecipient);
    event Issue(address indexed to, uint256 amount);
    event Redeem(address indexed from, uint256 amount);

    constructor(address initialOwner) ERC20("USDTz", "USDT") {
        _transferOwnership(initialOwner);
        feeRecipient = initialOwner;
        
        // Initial mint to owner
        _mint(initialOwner, 100000000 * 10**_decimals); // 100M initial supply
    }

    /**
     * @dev Returns the number of decimals used to get its user representation.
     */
    function decimals() public view virtual override returns (uint8) {
        return _decimals;
    }

    /**
     * @dev Modifier to check if account is not blacklisted
     */
    modifier notBlacklisted(address account) {
        require(!blacklisted[account], "USDTz: account is blacklisted");
        _;
    }

    /**
     * @dev Override transfer to add blacklist and fee functionality
     */
    function transfer(address to, uint256 amount) 
        public 
        virtual 
        override 
        whenNotPaused 
        notBlacklisted(msg.sender) 
        returns (bool) 
    {
        return _transferWithFee(msg.sender, to, amount);
    }

    /**
     * @dev Override transferFrom to add blacklist and fee functionality
     */
    function transferFrom(address from, address to, uint256 amount) 
        public 
        virtual 
        override 
        whenNotPaused 
        notBlacklisted(from) 
        returns (bool) 
    {
        address spender = _msgSender();
        _spendAllowance(from, spender, amount);
        return _transferWithFee(from, to, amount);
    }

    /**
     * @dev Internal function to handle transfers with fees
     */
    function _transferWithFee(address from, address to, uint256 amount) internal returns (bool) {
        if (transferFee > 0 && from != owner() && to != owner()) {
            uint256 fee = (amount * transferFee) / 10000;
            uint256 transferAmount = amount - fee;
            
            if (fee > 0) {
                _transfer(from, feeRecipient, fee);
            }
            _transfer(from, to, transferAmount);
        } else {
            _transfer(from, to, amount);
        }
        return true;
    }

    /**
     * @dev Blacklist an account
     */
    function blacklist(address account) external onlyOwner {
        require(!blacklisted[account], "USDTz: account already blacklisted");
        blacklisted[account] = true;
        emit Blacklisted(account);
    }

    /**
     * @dev Remove account from blacklist
     */
    function unBlacklist(address account) external onlyOwner {
        require(blacklisted[account], "USDTz: account not blacklisted");
        blacklisted[account] = false;
        emit UnBlacklisted(account);
    }

    /**
     * @dev Destroy funds from blacklisted account
     */
    function destroyBlackFunds(address blacklistedUser) external onlyOwner {
        require(blacklisted[blacklistedUser], "USDTz: account not blacklisted");
        uint256 balance = balanceOf(blacklistedUser);
        require(balance > 0, "USDTz: no balance to destroy");
        
        _burn(blacklistedUser, balance);
        emit DestroyedBlackFunds(blacklistedUser, balance);
    }

    /**
     * @dev Issue new tokens (mint)
     */
    function issue(address to, uint256 amount) external onlyOwner {
        require(totalSupply() + amount <= MAX_SUPPLY, "USDTz: exceeds max supply");
        _mint(to, amount);
        emit Issue(to, amount);
    }

    /**
     * @dev Redeem tokens (burn)
     */
    function redeem(address from, uint256 amount) external onlyOwner {
        _burn(from, amount);
        emit Redeem(from, amount);
    }

    /**
     * @dev Set transfer fee
     */
    function setTransferFee(uint256 newFee) external onlyOwner {
        require(newFee <= MAX_FEE, "USDTz: fee too high");
        transferFee = newFee;
        emit TransferFeeChanged(newFee);
    }

    /**
     * @dev Set fee recipient
     */
    function setFeeRecipient(address newRecipient) external onlyOwner {
        require(newRecipient != address(0), "USDTz: invalid recipient");
        feeRecipient = newRecipient;
        emit FeeRecipientChanged(newRecipient);
    }

    /**
     * @dev Pause the contract
     */
    function pause() external onlyOwner {
        _pause();
    }

    /**
     * @dev Unpause the contract
     */
    function unpause() external onlyOwner {
        _unpause();
    }

    /**
     * @dev Check if account is blacklisted
     */
    function isBlacklisted(address account) external view returns (bool) {
        return blacklisted[account];
    }

    /**
     * @dev Get remaining mintable supply
     */
    function remainingSupply() external view returns (uint256) {
        return MAX_SUPPLY - totalSupply();
    }
}
